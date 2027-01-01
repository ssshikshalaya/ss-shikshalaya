const DRIVE_THEORY_FOLDER_ID = ""; // Paste your Theory_Uploads Drive folder ID here
const ADMIN_PASSCODE_PROP = "ADMIN_PASSCODE";
const SHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();

function doGet(e) { return handleRequest(e, "GET"); }
function doPost(e) { return handleRequest(e, "POST"); }

function handleRequest(e, method) {
  try {
    const params = e && e.parameter ? e.parameter : {};
    const body = e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {};
    const action = body.action || params.action || "";

    if (action === "ping") return jsonOut({ ok: true, method });
    if (action === "getContent") return jsonOut({ ok: true, items: readRows("Content") });
    if (action === "getNotifications") return jsonOut({ ok: true, items: readRows("Notifications") });
    if (action === "listTests") return jsonOut({ ok: true, tests: publicTests() });
    if (action === "getTest") return jsonOut(getTestForStudent(params.test_id || body.test_id));
    if (action === "submitTest") return jsonOut(submitTest(body));
    if (action === "parentLookup") return jsonOut(parentLookup(params.student_id || body.student_id, params.dob || body.dob));
    if (action === "addReferral") return jsonOut(addReferral(body));

    if (action.startsWith("admin")) {
      const pass = body.passcode || params.passcode || "";
      const expected = PropertiesService.getScriptProperties().getProperty(ADMIN_PASSCODE_PROP);
      if (!expected || pass !== expected) {
        return jsonOut({ ok: false, error: "Unauthorized admin passcode." });
      }
      if (action === "adminListSubmissions") return jsonOut({ ok: true, submissions: readRows("Submissions") });
      if (action === "adminGradeAndRelease") return jsonOut(adminGradeAndRelease(body));
      if (action === "adminSendResultEmail") return jsonOut(adminSendResultEmail(body));
      if (action === "adminAddTest") return jsonOut(appendRow("Tests", body.test));
      if (action === "adminAddQuestion") return jsonOut(appendRow("Questions", body.question));
      if (action === "adminAddStudent") return jsonOut(appendRow("Students", body.student));
      if (action === "adminAddNotification") return jsonOut(appendRow("Notifications", body.notification));
      if (action === "adminAddContent") return jsonOut(appendRow("Content", body.content));
    }

    return jsonOut({ ok: false, error: "Unknown action." });
  } catch (err) {
    return jsonOut({ ok: false, error: err.message });
  }
}

function publicTests() {
  return readRows("Tests").map(t => ({
    test_id: t.test_id,
    title: t.title,
    class: t.class,
    mode: t.mode,
    start_at: t.start_at,
    end_at: t.end_at,
    duration_min: Number(t.duration_min || 60),
    publish_at: t.publish_at,
    status: t.status
  }));
}

function getTestForStudent(testId) {
  const test = readRows("Tests").find(t => String(t.test_id) === String(testId));
  if (!test) return { ok: false, error: "Test not found." };

  const now = new Date();
  if (test.start_at && now < new Date(test.start_at)) return { ok: false, error: "Exam has not started yet." };
  if (test.end_at && now > new Date(test.end_at)) return { ok: false, error: "Exam window has closed." };

  const questions = readRows("Questions")
    .filter(q => String(q.test_id) === String(testId))
    .map(q => ({
      q_id: q.q_id,
      type: q.type,
      prompt: q.prompt,
      options: safeJson(q.options_json, []),
      marks: Number(q.marks || 1),
      negative_marks: Number(q.negative_marks || 0)
    }));

  return { ok: true, test, questions };
}

function submitTest(body) {
  const testId = body.test_id;
  const studentId = String(body.student_id || "").trim();
  if (!testId || !studentId) return { ok: false, error: "Missing test_id or student_id." };

  const questions = readRows("Questions").filter(q => String(q.test_id) === String(testId));
  const answers = body.answers || {};
  let autoScore = 0;

  questions.forEach(q => {
    const ans = answers[q.q_id];
    if (ans === undefined || ans === null || String(ans).trim() === "") return;
    if (q.type === "MCQ" || q.type === "NUM") {
      if (String(ans).trim().toLowerCase() === String(q.correct_answer).trim().toLowerCase()) {
        autoScore += Number(q.marks || 0);
      } else {
        autoScore -= Number(q.negative_marks || 0);
      }
    }
  });

  const uploadedLinks = [];
  const uploads = body.theory_uploads || [];
  if (DRIVE_THEORY_FOLDER_ID && uploads.length) {
    const folder = DriveApp.getFolderById(DRIVE_THEORY_FOLDER_ID);
    uploads.forEach((u, idx) => {
      const blob = Utilities.newBlob(
        Utilities.base64Decode(u.base64),
        u.mimeType || "image/jpeg",
        `${studentId}_${testId}_q${idx + 1}_${u.name || "sheet.jpg"}`
      );
      const file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      uploadedLinks.push({ q_id: u.q_id || "", url: file.getUrl(), name: file.getName() });
    });
  }

  const subId = "SUB_" + Utilities.getUuid().slice(0, 8);
  appendRow("Submissions", {
    sub_id: subId,
    test_id: testId,
    student_id: studentId,
    submitted_at: new Date().toISOString(),
    answers_json: JSON.stringify(answers),
    theory_uploads_json: JSON.stringify(uploadedLinks),
    cheat_flags_json: JSON.stringify(body.cheat_flags || {}),
    auto_score: autoScore,
    theory_score: "",
    final_score: "",
    released: "FALSE",
    emailed_at: ""
  });

  return {
    ok: true,
    sub_id: subId,
    message: "Answer sheet recorded. Score will be released after scheduled evaluation."
  };
}

function parentLookup(studentId, dob) {
  const id = String(studentId || "").trim();
  const birth = String(dob || "").trim();
  const student = readRows("Students").find(
    s => String(s.student_id).trim() === id && String(s.dob).trim() === birth
  );
  if (!student) return { ok: false, error: "Invalid Student ID or Date of Birth." };

  const subs = readRows("Submissions")
    .filter(r => String(r.student_id).trim() === id)
    .map(r => {
      const isReleased = String(r.released).toUpperCase() === "TRUE";
      return {
        sub_id: r.sub_id,
        test_id: r.test_id,
        submitted_at: r.submitted_at,
        released: isReleased,
        final_score: isReleased ? r.final_score : "PENDING_RELEASE",
        cheat_summary: safeJson(r.cheat_flags_json, {})
      };
    });

  return {
    ok: true,
    student: { student_id: student.student_id, name: student.name, class: student.class },
    submissions: subs
  };
}

function adminGradeAndRelease(body) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName("Submissions");
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const subCol = headers.indexOf("sub_id");
  const theoryCol = headers.indexOf("theory_score");
  const finalCol = headers.indexOf("final_score");
  const relCol = headers.indexOf("released");
  const autoCol = headers.indexOf("auto_score");

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][subCol]) === String(body.sub_id)) {
      const autoScore = Number(data[i][autoCol] || 0);
      const theoryScore = Number(body.theory_score || 0);
      const total = autoScore + theoryScore;
      sheet.getRange(i + 1, theoryCol + 1).setValue(theoryScore);
      sheet.getRange(i + 1, finalCol + 1).setValue(total);
      sheet.getRange(i + 1, relCol + 1).setValue(body.released ? "TRUE" : "FALSE");
      return { ok: true, final_score: total };
    }
  }
  return { ok: false, error: "Submission not found." };
}

function adminSendResultEmail(body) {
  const sub = readRows("Submissions").find(r => String(r.sub_id) === String(body.sub_id));
  if (!sub) return { ok: false, error: "Submission not found." };
  if (String(sub.released).toUpperCase() !== "TRUE") {
    return { ok: false, error: "Release the result before emailing." };
  }
  const student = readRows("Students").find(s => String(s.student_id) === String(sub.student_id));
  if (!student || !student.email) return { ok: false, error: "Student email not found." };

  const subject = `S.S. Shikshalaya Result Released — ${sub.test_id}`;
  const text = `Hello ${student.name} (ID: ${student.student_id}),\n\nYour result for ${sub.test_id} has been released.\nFinal Score: ${sub.final_score}\n\nRegards,\nSaurav Jain\nS.S. Shikshalaya`;
  MailApp.sendEmail({ to: student.email, replyTo: "s.s.shikshalaya@gmail.com", subject, body: text });

  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName("Submissions");
  const data = sheet.getDataRange().getValues();
  const subCol = data[0].indexOf("sub_id");
  const emailCol = data[0].indexOf("emailed_at");
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][subCol]) === String(body.sub_id)) {
      sheet.getRange(i + 1, emailCol + 1).setValue(new Date().toISOString());
      break;
    }
  }
  return { ok: true, sent_to: student.email };
}

function addReferral(body) {
  return appendRow("Referrals", {
    ref_id: "REF_" + Utilities.getUuid().slice(0, 8),
    referrer_student_id: body.referrer_student_id || "",
    referred_name: body.referred_name || "",
    referred_class: body.referred_class || "",
    status: "PENDING",
    reward_note: "",
    created_at: new Date().toISOString()
  });
}

function readRows(tabName) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(tabName);
  const rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return [];
  const headers = rows[0];
  return rows.slice(1).map(r => {
    const obj = {};
    headers.forEach((h, idx) => (obj[h] = r[idx]));
    return obj;
  });
}

function appendRow(tabName, obj) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(tabName);
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  sheet.appendRow(headers.map(h => (obj && obj[h] !== undefined ? obj[h] : "")));
  return { ok: true };
}

function safeJson(str, fallback) {
  try { return JSON.parse(str); } catch (e) { return fallback; }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
