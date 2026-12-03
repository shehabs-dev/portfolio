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
    tagline: "AI-Powered Plant Disease Monitoring Platform",
    // short: 1-2 sentences shown on the home-page card.
    short: "Offline-first Flutter app that diagnoses plant diseases on-device and syncs reports when connectivity returns.",
    // period: dates as written in your CV.
    period: "Oct 2025 – Jul 2026",
    role: "Flutter Developer",
    // team: who you worked with. Use null to hide it.
    team: "Team of four developers (graduation project)",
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
    overview: "PlantDoctor is an AI platform for plant disease detection and monitoring, built for Egyptian farmers. The complete system has a Flutter mobile app, an AI classification model, a RAG system, a backend, and a React monitoring dashboard that shows plant disease distribution across Egypt.",
    problem: "Farmers need a fast answer when a crop looks sick, often without a reliable connection in the field. Detection has to work offline, and guidance on treatment and prevention should follow when the network is available.",
    solution: "The Flutter app runs a TensorFlow Lite model on the device and returns the disease name and confidence without internet. When online, it asks the team's RAG service for disease information, treatment, and prevention. Reports are stored locally and synced to the shared backend later.",
    // ownership: "built by me vs teammates" box. Use it for team projects only.
    // Delete the whole ownership block for solo projects.
    ownership: {
      mine: [
        "The complete Flutter mobile application and its integrations",
        "Seven feature modules, including authentication, chat, and reports",
        "On-device TensorFlow Lite inference integration",
        "Offline-first storage, report queue, and Firestore sync",
        "Firebase Authentication, location-based reporting, Cloudinary uploads",
        "GitHub Actions release builds and Shorebird tester updates"
      ],
      teammates: [
        { who: "AI developer", what: "Classification model and RAG system" },
        { who: "Backend teammates", what: "Backend services" },
        { who: "Frontend teammates", what: "React monitoring dashboard" }
      ]
    },
    // features: "What I implemented" bullet list. Start each with a verb. Match your CV.
    features: [
      "Developed the complete Flutter app, organized into 7 feature modules using Clean Architecture and Cubit",
      "Integrated an on-device TensorFlow Lite model that recognizes 33 plant classes across 10 crops and returns the disease name and confidence score without internet",
      "Integrated the team's RAG service to show disease information, treatment, and prevention guidance when connectivity is available",
      "Built an offline-first architecture with Hive, Firestore offline persistence, and a report queue that syncs to Cloud Firestore when connectivity returns",
      "Implemented Firebase Authentication and location-based disease reporting with user permission",
      "Uploaded report images through Cloudinary",
      "Set up GitHub Actions to build the release APK on every push and publish it to GitHub Releases",
      "Delivered tester updates over the air with Shorebird",
      "Collaborated through Git and GitHub, including pull requests"
    ],
    // decisions: "Engineering decisions" cards. title + text (1-2 sentences, why you chose it).
    decisions: [
      { title: "On-device inference first", text: "Diagnosis needs no network. The model returns a disease name and confidence locally, so the core feature works in the field." },
      { title: "Report queue with deferred sync", text: "Reports are written locally and queued. They sync to Cloud Firestore when connectivity returns." },
      { title: "Online-only features degrade gracefully", text: "Treatment and prevention guidance comes from the RAG service and is shown when connectivity is available." },
      { title: "Feature modules on Clean Architecture", text: "Seven modules, each layered and driven by Cubit, keep authentication, chat, and reports independent of each other." },
      { title: "Location with consent", text: "Location is attached to disease reports only with user permission." }
    ],
    // architecture: diagram of the parts of the system. Mark which part is yours.
    // Optional. Delete the whole block if not needed.
    architecture: {
      note: "Only the Flutter app column is my work. The other components were built by teammates and are shown for context.",
      mine: {
        title: "Flutter mobile app (mine)",
        items: ["7 feature modules, Cubit", "TensorFlow Lite inference", "Hive + Firestore offline persistence", "Report queue and sync", "Firebase Auth, Cloudinary upload"]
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
    short: "REST-backed store app with token persistence, infinite scroll, and product deep links.",
    period: "Oct 2026",
    role: "Flutter Developer",
    team: "HumaVolve Flutter Training Program",
    stack: ["Flutter", "Dio", "Cubit", "GetIt", "GoRouter", "Secure Storage"],
    github: "https://github.com/shehabs-dev/Ecommerce-Huma-volve",
    demo: null,
    cover: "assets/images/projects/covers/store.webp",
    overview: "A Flutter e-commerce application built during the HumaVolve Flutter training program. The UI was provided; my work was connecting it to the DummyJSON REST API and structuring the code with Clean Architecture.",
    problem: "Turn a static UI into a working store: real authentication, paginated product loading, and shareable product links, in a codebase that stays easy to extend.",
    solution: "Data, domain, and presentation layers with seven use cases, Cubit for state, and GetIt for injection. Dio handles the API, Secure Storage keeps the session, and GoRouter handles product deep links.",
    features: [
      "Connected the provided UI to the DummyJSON REST API with Dio for sign-in, sign-up, and product loading",
      "Stored tokens in secure storage to restore the session at launch",
      "Applied Clean Architecture with data, domain, and presentation layers and 7 use cases, using Cubit and GetIt",
      "Implemented infinite-scroll pagination with limit/offset queries, end-of-list detection, and a load-more error state",
      "Added product deep links using GoRouter routes and an Android intent filter, plus link sharing"
    ],
    decisions: [
      { title: "Tokens in secure storage", text: "The session is restored at launch from secure storage rather than plain preferences." },
      { title: "Explicit pagination states", text: "End-of-list detection and a load-more error state keep infinite scroll predictable." },
      { title: "One use case per action", text: "Seven use cases isolate business rules from the UI and from Dio." },
      { title: "Deep links through the router", text: "GoRouter routes and an Android intent filter open a product directly from a shared link." }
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
    tagline: "Offline rich-text notes in English and Arabic",
    short: "Rich-text editor with local SQLite storage, localization, and light, dark, and system themes.",
    period: "Jul 2025 – Oct 2025",
    role: "Flutter Developer",
    team: null,
    stack: ["Flutter", "SQLite", "Flutter Quill", "GoRouter", "Localization"],
    github: "https://github.com/shehabs-dev/flutter-notes",
    demo: null,
    cover: "assets/images/projects/covers/notes.webp",
    overview: "A notes app with a rich-text editor that works fully offline and supports English and Arabic.",
    problem: "A notes app should work without internet and fit the user's language, theme, and text size.",
    solution: "Notes are stored locally in SQLite. Flutter Quill provides formatting, GoRouter handles navigation, and the layout adapts to screen size.",
    features: [
      "Built a rich-text note editor with Flutter Quill supporting formatting and favorites, with GoRouter navigation",
      "Stored notes locally in SQLite for offline access and added English and Arabic localization",
      "Implemented responsive layouts, adjustable font sizes, and light, dark, and system themes"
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
    tagline: "Map viewer with live location and place search",
    short: "Flutter map app with live location tracking, place autocomplete search, and tap-to-add markers on OpenStreetMap.",
    period: "2025",
    role: "Flutter Developer",
    team: null,
    stack: ["Flutter", "flutter_map", "OpenStreetMap", "Geolocator", "Geoapify API"],
    github: "https://github.com/shehabs-dev/flutter-map-app",
    githubLabel: "View code on GitHub",
    demo: null,
    cover: "assets/images/projects/covers/mymap.webp",
    overview: "MyMap is a lightweight Flutter map viewer. It shows the user's live position on OpenStreetMap, lets them search for places, and lets them drop their own markers on the map. It was the first project I published on GitHub.",
    problem: "A map app depends on device permissions and a live location signal, and both can fail. The app has to ask for permission clearly, recover when location is denied or unavailable, and stay usable while the user pans the map.",
    solution: "A permission check runs at launch with a loading animation. Once a position is found, the map opens with a live location marker, a floating search bar backed by the Geoapify autocomplete API, and controls to recenter and add markers.",
    features: [
      "Rendered an interactive OpenStreetMap view with flutter_map and a live location marker driven by the Geolocator position stream",
      "Handled location permissions at launch, with separate dialogs for denied and permanently denied states and a shortcut to the app settings",
      "Added a retry screen when the location cannot be found, and a Lottie loading animation while it is being located",
      "Built a floating search bar with debounced place autocomplete using the Geoapify REST API",
      "Implemented marker management: tap the map to place a marker, then confirm or cancel it",
      "Added a recenter button whose icon changes when location services are turned off",
      "Used flutter_screenutil for responsive sizing and a custom light theme and font"
    ],
    decisions: [
      { title: "Stop auto-centering when the user pans", text: "The map follows the user until they drag it, so it never fights their gestures. The recenter button turns following back on." },
      { title: "Debounced search", text: "Autocomplete requests wait 500 ms after typing stops, which avoids a request on every keystroke." },
      { title: "Permission states handled separately", text: "A denied permission and a permanently denied one need different next steps, so each has its own dialog." },
      { title: "Location stream errors handled", text: "Errors from the position stream are caught, so a failed location update does not crash the map." },
      { title: "Small, focused scope", text: "One map screen with local state keeps the project simple. The larger architecture work is in PlantDoctor and the E-Commerce app." }
    ],
    gallery: [
      { src: "assets/images/projects/mymap/world-view.webp", caption: "Map with current location" },
      { src: "assets/images/projects/mymap/live-location.webp", caption: "Live location, city view" },
      { src: "assets/images/projects/mymap/place-search.webp", caption: "Place search autocomplete" }
    ]
  }

];
