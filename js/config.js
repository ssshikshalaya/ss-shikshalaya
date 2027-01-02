window.SS_CONFIG = {
  brand: {
    name: "S.S. Shikshalaya",
    tagline: "Strong basics today, confident results tomorrow",
    founder: "Saurav Jain",
    founderRole: "Founder",
    email: "s.s.shikshalaya@gmail.com",
    whatsapp: "917002263388",
    instagramHandle: "@s.s.shikshalaya",
    youtubeHandle: "@s.s.shikshalaya",
    theme: "light",
    hideOfflineAddress: true,
    showEmailRecommendations: false
  },

  apiUrl: "https://script.google.com/macros/s/AKfycbxac8f9w_UgF7EQfm2D_QCZ6iaYKBfahyq180wG0Eodc8B46djB7Zg0o5t9lWzrWyku3w/exec",

  // Replace with responder /viewform URLs (never /edit)
  forms: {
    registration: "https://docs.google.com/forms/d/1t6XkNqyYzPbMF4URPwKn15QrzODohXL-iHKTTR0C11I/viewform",
    enquiry: "https://docs.google.com/forms/d/1rmdEFJYUaOR5z-CpHHVOgQnlA7VfHF5hi8q-EgPiU2Q/viewform",
    monthlyPayment: "https://docs.google.com/forms/d/1N34JgEslZYPzNoFrgUlNJQJxM8MhTyI7FrjcCI9yea8/viewform"
  },

  seed: {
    videoModes: ["FREE_PUBLIC", "UNLISTED", "LIVE"],
    noteAccessPolicy: "PER_FILE_NO_FOLDER_BROWSE",

    posters: [
      {
        badge: "Admissions Open",
        title: "Strong basics today, confident results tomorrow",
        desc: "Structured video lessons, isolated notes, and guided practice designed for clarity and consistency.",
        ctaLabel: "Explore Courses",
        ctaHref: "courses.html"
      },
      {
        badge: "Free Preview",
        title: "Learn First, Enroll With Confidence",
        desc: "Watch free public sessions and submit your registration or guidance request via Google Forms.",
        ctaLabel: "Register / Enquiry",
        ctaHref: "register.html"
      },
      {
        badge: "Free App",
        title: "Install S.S. Shikshalaya on Android, Windows & iOS",
        desc: "One-tap browser installation with zero app-store fees.",
        ctaLabel: "Download App",
        ctaHref: "#download-app"
      }
    ],

    teachers: [
      {
        id: "TCH_01",
        name: "Saurav Jain",
        role: "Founder & Faculty",
        subjects: ["Foundations", "Concept Building"],
        bio: "Leads structured academic delivery, practice design, and student mentorship. Additional faculty profiles can be added anytime."
      }
    ],

    courses: [
      {
        id: "CRS_CORE_01",
        title: "Concept & Practice Foundation",
        subject: "General Academics",
        mode: "Free Preview + Unlisted + Live",
        duration: "Flexible / Monthly",
        summary: "Clear concept breakdowns, organized practice sheets, and periodic assessments."
      }
    ],

    notifications: [
      {
        id: "NTC_01",
        title: "Portal Update",
        message: "Dedicated pages for courses, profiles, registration, and monthly payment logs are live.",
        audience: "ALL"
      },
      {
        id: "NTC_02",
        title: "Monthly Fee Confirmation",
        message: "After completing monthly payment, submit your confirmation form so access stays active.",
        audience: "STUDENTS_PARENTS"
      }
    ],

    sampleTest: {
      id: "TST_SAMPLE_01",
      title: "Concept Check (Sample)",
      durationMin: 20,
      status: "SAMPLE"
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
    courses: "courses.html",
    teachers: "teachers.html",
    lectures: "lectures.html",
    notes: "notes.html",
    tests: "tests.html",
    profile: "profile.html",
    register: "register.html",
    legal: "legal.html",
    student: "student.html",
    parent: "parent.html",
    admin: "admin.html"
  }
};
