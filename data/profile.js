/* Single source of truth for personal info. Matches assets/files/Shehab_Saber_CV.pdf */
window.PROFILE = {
  name: "Shehab Saber Abdallah",
  shortName: "Shehab Saber",
  location: "Egypt",
  email: "shehab.saber.dev@gmail.com",
  phone: "+20 111 650 1265",
  github: "https://github.com/shehabs-dev",
  linkedin: "https://linkedin.com/in/shehab-saber-a78746355",
  cv: "assets/files/Shehab_Saber_CV.pdf",
  heroStack: ["Flutter", "Dart", "Cubit / BLoC", "Clean Architecture", "REST APIs", "Firebase", "Hive", "TensorFlow Lite"],
  about: [
    "I'm a Flutter developer based in Egypt. I build cross-platform mobile apps with a focus on maintainable code, clear architecture, and reliable integrations.",
    "I've worked on individual projects and as part of a four-developer team. On PlantDoctor, I built the Flutter mobile app and collaborated with teammates through Git and GitHub pull requests."
  ],
  aboutPoints: [
    "Feature-based app structure and Clean Architecture",
    "REST API and Firebase integration",
    "Offline data storage and synchronization"
  ],
  engineering: [
    {
      title: "Separation of concerns",
      text: "Every feature is split into data, domain, and presentation layers. In the E-Commerce app, seven use cases keep business rules out of the UI and out of the Dio data layer.",
      example: "E-Commerce"
    },
    {
      title: "Offline-first by design",
      text: "PlantDoctor runs diagnosis on-device with TensorFlow Lite. Reports are stored in Hive and queued, then synced to Cloud Firestore when connectivity returns.",
      example: "PlantDoctor"
    },
    {
      title: "Pagination and loading states",
      text: "Infinite-scroll pagination uses limit/offset queries with end-of-list detection and an explicit load-more error state, so a failed page never breaks the list.",
      example: "E-Commerce"
    },
    {
      title: "Dependency injection",
      text: "GetIt wires repositories, use cases, and Cubits so each layer can be swapped or tested in isolation.",
      example: "E-Commerce"
    },
    {
      title: "Navigation and deep linking",
      text: "Product deep links use GoRouter routes and an Android intent filter, with link sharing from the product screen.",
      example: "E-Commerce"
    },
    {
      title: "Release workflow",
      text: "GitHub Actions builds the release APK on every push and publishes it to GitHub Releases. Shorebird delivers tester updates over the air.",
      example: "PlantDoctor"
    }
  ],
  education: {
    degree: "Bachelor of Commerce, Major in Public Policy and Information Systems (PPIS)",
    school: "Faculty of Commerce, Assiut University",
    date: "Graduated June 2026",
    detail: "Grade: Very Good (B+) · GPA 3.13 / 4.0"
  },
  training: { name: "Flutter Training Program", org: "HumaVolve", date: "October 2026" },
  languages: [{ name: "Arabic", level: "Native" }, { name: "English", level: "B2" }]
};
