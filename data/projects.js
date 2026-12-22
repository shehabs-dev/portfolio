/*
 * ============================================================
 *  PROJECTS DATA  (the only file you edit to manage projects)
 * ============================================================
 *  Each { ... } block below is one project. The home page cards and
 *  the case-study page (projects/<slug>/index.html) are built from it.
 *
 *  ADD A PROJECT
 *   1. Copy a whole block (from "{" to "},") and paste it before the last "];".
 *   2. Change slug, name, tagline, short, period, role, stack, overview,
 *      problem, solution, features, decisions.
 *   3. Copy the folder projects/notes/ to projects/<your-slug>/ and in its
 *      index.html change: <title>, the description meta, and
 *      window.PROJECT_SLUG="<your-slug>".
 *   4. Put images in assets/images/projects/ (.webp, see IMAGE SIZES below).
 *
 *  IMAGE SIZES  (save as .webp, keep each file under about 150 KB)
 *   - cover (card thumbnail + case-study header): 1200 x 675 px, 16:9
 *       The card crops to 16:9, so keep important content away from the edges.
 *       It is shown about 640 px wide on the case-study page.
 *   - gallery screenshots: 720 px wide, portrait phone screenshots (crop off the
 *       status bar and navigation bar first), about 9:19. Use the same size for all
 *       images in one gallery. Keep them at 720 px wide: they open large when clicked.
 *   - the cover also opens large when clicked on the project page.
 *   - PlantDoctor big card (home page): uses the cover. If a featured project has
 *       no cover, it falls back to the first 3 gallery images.
 *   - Profile photo (assets/images/profile/shehab.webp): 1000 x 1119 px, portrait,
 *       with its dark background already included (not transparent).
 *   - Social preview (assets/images/social-preview-v6.jpg): 1200 x 630 px. Change the file name (v7, v8...) when you replace it, so WhatsApp / LinkedIn do not show an old cached copy.
 *
 *  UPDATE A PROJECT   Edit the text, save, refresh the browser.
 *  CHANGE A COVER     Replace the file in assets/images/projects/covers/
 *                     (or point "cover" to a new file).
 *
 *  RULES
 *   - Order here = order on the site (cards appear top to bottom).
 *   - Only ONE project should have featured: true. It becomes the big card
 *     (the first one marked, if several are).
 *   - Optional fields: leave them out or set null and that part is hidden
 *     (github, demo, team, metrics, ownership,
 *     architecture, gallery).
 *   - Write only what is true and in your CV or repos. No invented numbers.
 *   - Keep quotes "..." balanced and put a comma after each field and block.
 *     If the site goes blank, a typo here is the usual cause: open the
 *     browser console (F12) to see the line.
 * ============================================================
 */
window.PROJECTS = [
  {
    // slug: URL name, lowercase, no spaces. Must match the folder name projects/<slug>/
    slug: "plantdoctor",
    // featured: true = shown as the big card at the top. Only one project should use it.
    // The big card shows the "cover" (falls back to the first 3 gallery images if there is none).
    featured: true,
    name: "PlantDoctor",
    // tagline: one line under the title on the case-study page.
    tagline: "Offline-first plant disease diagnosis and monitoring",
    // short: 1-2 sentences shown on the home-page card.
    short: "Flutter app for on-device plant disease diagnosis, with report syncing when a connection is available.",
    // period: dates as written in your CV.
    period: "Oct 2025 to Jul 2026",
    role: "Flutter Developer",
    // team: who you worked with. Use null to hide it.
    team: "Team of four developers",
    // stack: technologies. Cards show the first 4; the case-study page shows all.
    stack: ["Flutter", "Dart", "Cubit", "Firebase", "Cloud Firestore", "Cloudinary", "TensorFlow Lite", "Hive"],
    // github / demo: full URL, or null to hide the button. Only real links.
    github: "https://github.com/shehabs-dev/plantdoctor-app",
    // githubLabel: optional button text (default: "View code on GitHub").
    githubLabel: "Flutter app repository",
    demo: null,
    // cover: required for non-featured projects. Used on the case-study header and on the home card.
    // Size: 1200 x 675 px (16:9), .webp, under about 150 KB.
    cover: "assets/images/projects/covers/plantdoctor.webp",
    // coverEdge: [topColor, bottomColor] of the cover image edges. Used only by the big featured card so the
    // image blends into its panel. Get them from the top and bottom edge of the cover. Optional.
    coverEdge: ["#2c343e", "#1e232b"],
    // metrics: big numbers on the featured card only. Remove if you have no real numbers.
    metrics: [
      { value: "7", label: "feature modules" },
      { value: "33", label: "plant classes" },
      { value: "10", label: "crops" }
    ],
    // overview / problem / solution: short paragraphs on the case-study page.
    overview: "PlantDoctor is a plant-disease monitoring platform for Egyptian farmers. The project combines a Flutter mobile app with an AI model, a RAG service, backend services, and a React dashboard.",
    problem: "Farmers may have unreliable internet in the field, so disease diagnosis needs to work offline. Treatment guidance and report syncing can use the network when it is available.",
    solution: "The Flutter app runs the integrated TensorFlow Lite model on-device. It stores reports locally and syncs them when connectivity returns; when online, it connects to the team's RAG service for disease information and treatment guidance.",
    // decisions: "Engineering decisions" cards. title + text (1-2 sentences, why you chose it).
    decisions: [
      { title: "On-device diagnosis", text: "I integrated the team's TensorFlow Lite model so the core diagnosis flow does not depend on an internet connection." },
      { title: "Deferred report sync", text: "Reports are saved locally first and synced with Cloud Firestore when connectivity returns." },
      { title: "Feature-based architecture", text: "Seven feature modules use separate data, domain, and presentation layers with Cubit to keep app areas independent." },
      { title: "Location with consent", text: "A report includes the user's location only after permission is granted." }
    ],
    // architecture: diagram of the parts of the system. Mark which part is yours.
    // Optional. Delete the whole block if not needed.
    architecture: {
      note: "The AI model, RAG service, backend, and React dashboard were built by teammates. This case study focuses on my Flutter app work.",
      mine: {
        title: "Flutter mobile app",
        items: [
          "Built the Flutter app with seven feature modules using Clean Architecture and Cubit, including authentication, chat, and reports.",
          "Integrated the team's TensorFlow Lite model for on-device diagnosis across 33 plant classes and 10 crops.",
          "Connected the app to the team's RAG service for disease information, treatment, and prevention guidance.",
          "Implemented local report storage with Hive and Firestore offline persistence, followed by sync when connectivity returns.",
          "Integrated Firebase Authentication, permission-based location, and image uploads through Cloudinary.",
          "Set up GitHub Actions for release APK builds and used Shorebird to deliver tester updates."
        ]
      },
      others: [
        { title: "AI classification model", owner: "AI developer", items: ["33 classes, 10 crops", "Packaged as a TensorFlow Lite model"] },
        { title: "RAG system", owner: "AI developer", items: ["Disease info, treatment, prevention"] },
        { title: "Backend", owner: "Backend teammates", items: ["Services used by the app and dashboard"] },
        { title: "React monitoring dashboard", owner: "Frontend teammates", items: ["Disease distribution across Egypt"] }
      ]
    },
    // gallery: screenshots shown as a scrolling row. src = image path, caption = label under it.
    // Size: 720 px wide portrait phone screenshots, .webp, same size for all images. Click opens them large.
    gallery: [
      { src: "assets/images/projects/plantdoctor/login.webp", caption: "Sign in" },
      { src: "assets/images/projects/plantdoctor/diagnosis.webp", caption: "Diagnosis chat" },
      { src: "assets/images/projects/plantdoctor/rag.webp", caption: "RAG treatment guidance" },
      { src: "assets/images/projects/plantdoctor/history.webp", caption: "Conversation history" },
      { src: "assets/images/projects/plantdoctor/profile.webp", caption: "Profile and settings" }
    ]
  },
  {
    // E-Commerce: cover is a 3-phone composite of the real app. Gallery images are in assets/images/projects/ecommerce/.
    slug: "ecommerce",
    featured: false,
    name: "E-Commerce App",
    tagline: "Flutter Training Program Project",
    short: "Connected a provided store UI to the DummyJSON API, adding authentication, pagination, and product deep links.",
    period: "Oct 2026",
    role: "Flutter Developer",
    team: null,
    stack: ["Flutter", "Dio", "Cubit", "GetIt", "GoRouter", "Secure Storage"],
    github: "https://github.com/shehabs-dev/Ecommerce-Huma-volve",
    demo: null,
    cover: "assets/images/projects/covers/store.webp",
    overview: "A Flutter storefront built during the HumaVolve training program. The UI was provided; I connected it to the DummyJSON REST API and organized the app with Clean Architecture.",
    problem: "The provided interface was static; the task was to connect it to live data and make the main store flows work.",
    solution: "I organized the app into data, domain, and presentation layers, with Cubit for state management and GetIt for dependency injection.",
    features: [
      "Connected the provided UI to the DummyJSON REST API with Dio for sign-in, sign-up, and product requests.",
      "Stored authentication tokens securely and restored the session when the app launches.",
      "Implemented limit/offset pagination with end-of-list detection and a separate load-more error state.",
      "Added shareable product links using GoRouter and an Android intent filter."
    ],
    decisions: [
      { title: "Use cases for business actions", text: "Seven focused use cases keep application rules separate from widgets and Dio requests." },
      { title: "Explicit pagination states", text: "Separating initial loading, loading more, end-of-list, and load-more errors keeps the product list predictable." },
      { title: "Secure session persistence", text: "Tokens are stored in secure storage rather than plain preferences and are used to restore the session at launch." }
    ],
    gallery: [
      { src: "assets/images/projects/ecommerce/login.webp", caption: "Sign in" },
      { src: "assets/images/projects/ecommerce/explore.webp", caption: "Explore products" },
      { src: "assets/images/projects/ecommerce/categories.webp", caption: "Category browsing" },
      { src: "assets/images/projects/ecommerce/product-details.webp", caption: "Product details" },
      { src: "assets/images/projects/ecommerce/add-to-cart.webp", caption: "Add to cart" },
      { src: "assets/images/projects/ecommerce/cart.webp", caption: "Cart and checkout summary" },
      { src: "assets/images/projects/ecommerce/profile.webp", caption: "Profile" }
    ]
  },
  {
    // Notes: gallery images live in assets/images/projects/notes/.
    slug: "notes",
    featured: false,
    name: "Flutter Notes",
    tagline: "Offline notes with rich-text editing",
    short: "Flutter notes app with SQLite storage, English and Arabic localization, and customizable themes.",
    period: "Jul 2025 to Oct 2025",
    role: "Flutter Developer",
    team: null,
    stack: ["Flutter", "SQLite", "Flutter Quill", "GoRouter", "Localization"],
    github: "https://github.com/shehabs-dev/flutter-notes",
    demo: null,
    cover: "assets/images/projects/covers/notes.webp",
    overview: "A Flutter notes app with a rich-text editor, local storage, and support for English and Arabic.",
    problem: "Notes should remain available without internet and adapt to the user's language, text size, and theme preferences.",
    solution: "I used SQLite for local storage, Flutter Quill for text formatting, and GoRouter for navigation. The layout adapts to different screen sizes.",
    features: [
      "Built a rich-text editor with Flutter Quill, including text formatting and favorites.",
      "Stored notes in SQLite for offline access and added English and Arabic localization.",
      "Added responsive layouts, adjustable font sizes, and light, dark, and system theme options."
    ],
    decisions: [
      { title: "Local-first storage", text: "SQLite keeps every note available offline." },
      { title: "Localization from the start", text: "English and Arabic are both supported." }
    ],
    gallery: [
      { src: "assets/images/projects/notes/light.webp", caption: "Notes list, light" },
      { src: "assets/images/projects/notes/dark.webp", caption: "Notes list, dark" },
      { src: "assets/images/projects/notes/editor.webp", caption: "Rich-text editor" },
      { src: "assets/images/projects/notes/settings.webp", caption: "Theme, language, text size" },
      { src: "assets/images/projects/notes/empty.webp", caption: "Empty state" }
    ]
  },
  {
    // MyMap: my first project, built in 2025 and the first one I published on GitHub. Facts taken from the repo code and README.
    slug: "mymap",
    featured: false,
    name: "MyMap",
    tagline: "Flutter map app with live location and place search",
    short: "Flutter map app with live location, place search, and user-added markers on OpenStreetMap.",
    period: "2025",
    role: "Flutter Developer",
    team: null,
    stack: ["Flutter", "flutter_map", "OpenStreetMap", "Geolocator", "Geoapify API"],
    github: "https://github.com/shehabs-dev/flutter-map-app",
    githubLabel: "View code on GitHub",
    demo: null,
    cover: "assets/images/projects/covers/mymap.webp",
    overview: "MyMap is a Flutter map app that displays the user's live position, supports place search, and lets users add markers. It was the first project I published on GitHub.",
    problem: "Location access can be denied or unavailable. The app needs clear permission handling and a recovery path without interrupting map navigation.",
    solution: "The app checks location permissions, displays the user's position on OpenStreetMap, and uses the Geoapify API for place autocomplete. Users can recenter the map or add their own markers.",
    features: [
      "Built an interactive OpenStreetMap view with flutter_map and live location updates from Geolocator.",
      "Handled denied and permanently denied location permissions, including a route to app settings.",
      "Added debounced place autocomplete using the Geoapify REST API.",
      "Implemented tap-to-add map markers and a control to recenter on the user's location."
    ],
    decisions: [
      { title: "Respect manual map movement", text: "Automatic location following stops when the user pans the map; the recenter control lets them resume it." },
      { title: "Debounced place search", text: "Autocomplete waits 500 ms after typing stops, reducing unnecessary API requests." },
      { title: "Separate permission states", text: "Denied and permanently denied permissions need different next steps, so the app handles them separately." }
    ],
    gallery: [
      { src: "assets/images/projects/mymap/world-view.webp", caption: "Map with current location" },
      { src: "assets/images/projects/mymap/live-location.webp", caption: "Live location, city view" },
      { src: "assets/images/projects/mymap/place-search.webp", caption: "Place search autocomplete" }
    ]
  }

];
