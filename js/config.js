window.SS_CONFIG = {
  brand: {
    name: "S.S. Shikshalaya",
    tagline: "Multi-Teacher Learning Portal",
    founder: "Saurav Jain",
    founderRole: "Founder",
    email: "s.s.shikshalaya@gmail.com",
    whatsapp: "916003774875",
    instagramHandle: "@s.s.shikshalaya",
    youtubeHandle: "@s.s.shikshalaya",
    hideOfflineAddress: true,
    showEmailRecommendations: false
  },

  // Keep your deployed Google Apps Script Web App URL here
  apiUrl: "https://script.google.com/macros/s/AKfycbxac8f9w_UgF7EQfm2D_QCZ6iaYKBfahyq180wG0Eodc8B46djB7Zg0o5t9lWzrWyku3w/exec",

  // Seeded starter data (editable / replaceable from Sheet & Admin Portal)
  seed: {
    classesActive: ["CLASS_5", "CLASS_6", "CLASS_7", "CLASS_8", "CLASS_9", "CLASS_10"],
    classesFuture: ["CLASS_11", "CLASS_12", "COMPETITIVE"],
    videoModes: ["FREE_PUBLIC", "UNLISTED", "LIVE"],
    noteAccessPolicy: "PER_FILE_NO_FOLDER_BROWSE",

    teachers: [
      {
        id: "TCH_01",
        name: "Saurav Jain",
        role: "Founder & Faculty",
        subjects: ["Foundations", "Problem Solving"],
        classes: ["CLASS_8", "CLASS_9", "CLASS_10"],
        bio: "Leads structured concept building, test design, and academic mentoring. Additional faculty profiles can be added anytime."
      }
    ],

    courses: [
      {
        id: "CRS_FOUND_CORE",
        title: "Foundation & Board Readiness Track",
        classLevel: "CLASS_9",
        subject: "General Academics",
        mode: "Hybrid (Free Preview + Unlisted + Live)",
        duration: "Ongoing",
        startDate: "2027-01-10",
        summary: "Structured concept videos, practice sheets, and moderated tests without locking the portal to a single textbook."
      }
    ],

    notifications: [
      {
        id: "NTC_01",
        title: "Portal v2 Rollout",
        message: "Classes 5–10 hub, moderated feedback, and registration requests are now live.",
        audience: "ALL"
      },
      {
        id: "NTC_02",
        title: "Free Demo Slots Open",
        message: "Book a demo session to preview teaching style before enrolling in any batch.",
        audience: "PARENTS_STUDENTS"
      }
    ],

    sampleTest: {
      id: "TST_SAMPLE_01",
      title: "Diagnostic Concept Check (Sample)",
      classLevel: "CLASS_9",
      durationMin: 20,
      status: "DRAFT_SAMPLE"
    },

    testimonials: [
      { name: "Manav Jalan", status: "APPROVED", quote: "Clear explanations and organized practice flow." },
      { name: "Aashika Jain", status: "APPROVED", quote: "Easy to revise topics before school tests." },
      { name: "Priyal Jain", status: "APPROVED", quote: "Consistent guidance and helpful doubt support." },
      { name: "Tvarika Jalan", status: "APPROVED", quote: "Structured sessions that keep preparation on track." },
      { name: "Veer Jain", status: "APPROVED", quote: "Step-by-step clarity from basics to exam questions." },
      { name: "Pari Jain", status: "APPROVED", quote: "Simple access to notes and regular check-ins." }
    ]
  },

  roles: {
    owner: "OWNER",
    manager: "MANAGER"
  },

  routes: {
    home: "index.html",
    teachers: "teachers.html",
    student: "student.html",
    parent: "parent.html",
    tests: "tests.html",
    notes: "notes.html",
    lectures: "lectures.html",
    admin: "admin.html"
  }
};
