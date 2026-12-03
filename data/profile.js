/* Single source of truth for personal info. Matches assets/files/Shehab_Saber_CV.pdf */
window.PROFILE = {
  name: "Shehab Saber Abdallah",
  shortName: "Shehab Saber",
  location: "Assiut, Egypt",
  email: "shehab.saber.dev@gmail.com",
  phone: "+20 111 650 1265",
  github: "https://github.com/shehabs-dev",
  linkedin: "https://linkedin.com/in/shehab-saber-a78746355",
  cv: "assets/files/Shehab_Saber_CV.pdf",
  heroStack: ["Flutter", "Dart", "Cubit / BLoC", "Clean Architecture", "MVVM", "REST APIs", "Firebase", "TensorFlow Lite"],
  facts: [
    { value: "2+", label: "years of Flutter" },
    { value: "4", label: "Flutter projects built" },
    { value: "7", label: "feature modules owned in PlantDoctor" }
  ],
  about: [
    "I'm a Flutter developer with 2+ years of hands-on experience building complete cross-platform mobile applications with Flutter and Dart.",
    "I structure apps with Clean Architecture and SOLID principles, manage state with Cubit and BLoC, and integrate REST APIs and Firebase. I also design offline-first apps with Hive and Cloud Firestore synchronization.",
    "In my graduation project, PlantDoctor, I owned the complete Flutter app of a four-developer team and worked with AI, backend, and frontend teammates through Git and GitHub pull requests."
  ],
  aboutPoints: [
    "Complete Flutter apps, from architecture to release builds",
    "Clean Architecture, feature-based structure, repository pattern",
    "Cubit / BLoC state management and dependency injection with GetIt",
    "REST API integration with Dio and token-based authentication",
    "Offline-first design with Hive, SQLite, and Firestore persistence",
    "Collaboration in a four-developer team"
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
      title: "Predictable loading states",
      text: "Infinite scroll uses limit/offset queries with end-of-list detection and an explicit load-more error state, so a failed page never breaks the list.",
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
    degree: "Bachelor of Commerce, Public Policy Information Systems (PPIS)",
    school: "Faculty of Commerce, Assiut University",
    date: "Graduated June 2026",
    detail: "Grade: Very Good (B+) · GPA 3.13 / 4.0"
  },
  training: { name: "Flutter Training Program", org: "HumaVolve", date: "October 2026" },
  languages: [{ name: "Arabic", level: "Native" }, { name: "English", level: "B2" }]
};
