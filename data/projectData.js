const projects = [
  {
    id: "continiuum-enginering-psv",
    title: "PSV",
    category: "App / Web Development",
    image: repoBase + "media/images/continuumEngineering.png",
    video: repoBase + "media/images/continuumEngineering2.png",
    successor: "",
    location: "Continiuum Engineering",
    description: "Took over the development of a legacy pressure safety valve monitoring application, performing a full audit and modernising the stack by upgrading dependencies and removing deprecated components. " +
                 "Refactored and stabilised the system to improve performance and maintainability. Led end-to-end Android deployment, resolving native-level issues (Gradle," +
                 " device compatibility, hardware interactions) to ensure reliable field performance",
    features: [
      "Typescript",
      "React",
      "React Native",
      "Android Development",
      "Full-Stack Development",
      "Commercial Project",
      "Legacy System Modernisation",
      "Component Migration",
      "Node js",
      "Docker",
      "Bash",
      "Java Script",
    ],
    github: null
  },

  {
    id: "continiuum-enginering-fms",
    title: "FMS",
    category: "App / Web Development",
    image: repoBase + "media/images/continuumEngineering.png",
    video: repoBase + "media/images/continuumEngineering3.png",
    successor: "",
    location: "Continiuum Engineering",
    description: "Took over the development of a legacy flange monitoring application, performing a full audit and modernising the stack by upgrading dependencies and removing deprecated components. " +
                 "Refactored and stabilised the system to improve performance and maintainability. Led end-to-end Android deployment, resolving native-level issues (Gradle," +
                 " device compatibility, hardware interactions) to ensure reliable field performance",
    features: [
      "Typescript",
      "React",
      "React Native",
      "Android Development",
      "Full-Stack Development",
      "Commercial Project",
      "Legacy System Modernisation",
      "Component Migration",
      "Node js",
      "Docker",
      "Bash",
      "Java Script",
    ],
    github: null
  },

  {
    id: "wysp",
    title: "Wsyp",
    category: "UI/UX Design",
    image: repoBase + "media/images/Wysp.jpg",
    video: repoBase + "media/videos/Wysp.mp4",
    successor: "",
    location: "Curtin University",
    description: "A collaborative capstone project undertaken at Curtin univeristy. Tasked with creating an educational coding environment for Computer Science students, inspired by UC Berkeley's Pacman AI project " + 
                 "We delivered a cross-platform IDE that allowed for both java and python coding, syntaxt checking and autosaving to help support the teaching of AI pathing algoirthms",
    features: [
      "Python",
      "Java",
      "PYQT5",
      "Cross-Platform",
      "JPype",
      "Custom IDE features",
      "Version Control",
      "Fullstack"
    ],
    github: "http://github.com/arlen-brower/Wysp"
  },

  {
    id: "barcodeReader",
    title: "Computer Vision: Barcode Reader",
    category: "Machine Perception",
    image: repoBase + "media/images/barcodeReader.jpg",
    video: repoBase + "media/videos/barcodeReader.mp4",
    successor: "",
    location: "Curtin University",
    description: "A machine vision pipeline to detect and decode barcode numbers from images. The project involved image preprocessin (using techniques such as grayscaling, blurring, edge detection, and morphological operations), contour detection to locate the barcode region, and decoding the barcode using the pyzbar library." +
                 "The whole assignment comprised of building the pipeline from scratch without using high-level libraries for barcode detection, the pipeline consisted of:" +
                 "1. Barcode dection and localization - Take an image of a product and find the barcode, the output is an image contain only the barcode numbers" +
                 "2. Barcode digit extraction - Using the barcode image above, extract the 13 indiviual numbers of the barcode. The output will be 13 individual images each containing one number" +
                 "3. Barcode digit reconition - Using the 13 images above, using machine learning identify what the numbers are inside each image. The output will be 13 txt files containing the number corresponding to each image." +
                 "Combining all three, complete the pipeline allowing you to find the numbers of a barcode in one click. It will take an image of a product and output the 13 numbers of the barcode in one single txt file.",
    features: [
      "Python",
      "scikit-learn",
      "torch",
      "Data Manipulation",
      "Machcine Learning",
      "LGMRegressor",
      "GBRegressor",
      "MLPRegressor",
      "Data Visualization",
      "SVR",
      "Machine Stacking",
    ],
    github: "https://github.com/Flosse02/ML"
  },

  {
    id: "bleve",
    title: "BLEVE Peak Pressure Prediction",
    category: "Machine Learning",
    image: repoBase + "media/images/bleve.jpg",
    video: repoBase + "media/videos/bleve.mp4",
    successor: "",
    location: "Curtin University",
    description: "A data driven machine learning project to predict the peak pressure of a BLEVE (Boiling Liquid Expanding Vapor Explosion) around an obstacle."+ 
                 "The project involved data preprocessing (cleaning), feature engineering, model selection (SVR, Regressors, SVR), and evaluation using various machine learning algorithms.",
    features: [
      "Python",
      "scikit-learn",
      "torch",
      "Data Manipulation",
      "Machcine Learning",
      "LGMRegressor",
      "GBRegressor",
      "MLPRegressor",
      "Data Visualization",
      "SVR",
      "Machine Stacking",
    ],
    github: "https://github.com/Flosse02/ML"
  },

  {
    id: "resume",
    title: "Online Resume",
    category: "UI/UX Design",
    image: repoBase + "media/images/onlineResume.jpg",
    video: repoBase + "media/videos/onlineResume.mp4",
    successor: "",
    location: "Home",
    description: "An online resume built using html and modern UI/UX practices, to show off my skill along with my qualifications.",
    features: [
      "HTML",
      "CSS",
      "JS",
      "Responsive Design",
      "Modern UI/UX"
    ],
    github: "https://github.com/Flosse02/Website-Resume"
  },

  {
    id: "smartPan",
    title: "Smart Pan",
    category: "App Development",
    image: repoBase + "media/images/smartPan.jpg",
    video: repoBase + "media/videos/smartPan.mp4",
    successor: "",
    location: "Home",
    description: "A recipe app that can be used standalone or with my smartHomeV4",
    features: [
      "Save and manage recipes",
      "Search recipes by name, ingredient, or tag, plus quick category filter chips (Breakfast, Quick, Vegetarian, etc.)",
      "Favourite recipes — starred from a card or the recipe detail screen, with a dedicated Favourites tab and a Favourites row on Home",
      "Shopping list — add a recipe's ingredients (scaled to your chosen servings) to a running, checkable shopping list; matching ingredients from different recipes are merged instead of duplicated",
      "Real-time sync",
      "Offline caching, including offline-created *and* offline-edited recipes, which sync automatically once reconnected",
      "Custom theme support",
      "Clean mobile-first UI (React Native)",
    ],
    github: "https://github.com/Flosse02/smartPan"
  },

  {
    id: "smartHomeV4",
    title: "Smarthome Device V4",
    category: "UI/UX + Electrical Engineering",
    image: repoBase + "media/images/smartHomeV4.png",
    video: repoBase + "media/videos/smartHomeV4.mp4",
    successor: "",
    location: "Home",
    description: "A basic IOT based smarthome with google calendar integration, music playback and basic home automation. This is the fourth version with improved features and design. (WIP)",
    features: [
      "Split Screen made in a 9:16 ratio",
      "Top Infomation bar with:",
      "Weather - Temprature, wind and weathercodes (shown as icons like ☁️ and ☀️)",
      "Time and date",
      "Smart area tabs to control what is shown in top half of screen",
      "Bottom half with",
      "Interactive calander linked to a google account",
      "Shows all you google calander events",
      "Allows the adding, editing and deleting of events",
      "Top info screen with:",
      "Pictures Tab - Shows slideshow of your pictures that are stored in the public/photos/ folder. Control the location and timeing of the slideshow in the .env folder",
      "Music Tab - For playing music, links to jellyfin server or a folder you decide to play music. Can then play this music on your device or a castable device that has been setup using Home Assistant",
      "Home Tab - Used to display and control your devices connected to your Home Assistant",
      "Notes Tab - Allows you to store and write notes, was initially meant to be intergrated with google keep but that is reserved for 'Buisness Customers' only :(",
      "Camera Tab - Intergrates with your cameras connected to Home Assistant and plays them for you to see. (Cannot verify as I do not have any)",
      "Weather Tab - Uses location to give indepth weather for today and next week, including hour by hour weather",
      "Clock Tab - Tab that uses clock and also has timers, alarms and stopwatch",
      "Monitor Tab - Monitors the device that it is run on and the jellyfin server",
      "Jellyfin Tab - Info about jellyfin server including continue watching, recently added and allows to search and download movies, tvs and animes",
      "Recipes Tab - Tab used to store, add and cook using recipes. Syncs live with my smartPan android app over websocket, no manual refresh needed. Includes buttons to remove duplicate recipes and to wipe all server-synced recipes",
      "Settings Tab - Can control mutiple settings like locations and time related stuff",
    ],
    github: "https://github.com/Flosse02/smartHomeV4"
  },

  {
    id: "smartHomeV3",
    title: "Smarthome Device V3 **ARCHIVED**",
    category: "UI/UX + Electrical Engineering",
    image: repoBase + "media/logos/archived.png",
    video: repoBase + "media/logos/archived.png",
    successor: "smartHomeV4",
    location: "Home",
    description: "A basic IOT based smarthome with google calendar integration, music playback and basic home automation. This is the third version with improved features and design. (WIP)",
    features: [
      "Custom Raspberry Pi setup",
      "Works with Google Calendar",
      "User-friendly dashboard"
    ],
    github: "https://github.com/Flosse02/smartHomeV3"
  },

  {
    id: "smartHomeV2",
    title: "Smarthome Device V2 **ARCHIVED**",
    category: "UI/UX + Electrical Engineering",
    image: repoBase + "media/logos/archived.png",
    video: repoBase + "media/logos/archived.png",
    successor: "smartHomeV3",
    location: "Home",
    description: " **ARCHIVED** replaced with smartHomeV3 \n A basic IOT based smarthome with google calendar integration, music playback and basic home automation. This is the second version with improved features and design. (WIP)",
    features: [
      "Custom Raspberry Pi setup",
      "Works with Google Calendar",
      "User-friendly dashboard"
    ],
    github: "https://github.com/Flosse02/smartHomeV2"
  },

  {
    id: "smartHome",
    title: "Smarthome Device **ARCHIVED**",
    category: "UI/UX + Electrical Engineering",
    image: repoBase + "media/logos/archived.png",
    video: repoBase + "media/logos/archived.png",
    successor: "smartHomeV2",
    location: "Home",
    description: "**ARCHIVED** replaced with smartHomeV3 \n A basic IOT based smarthome with google calendar integration, music playback and basic home automation. (ABANDONED)",
    features: [
      "Custom Raspberry Pi setup",
      "Works with Google Calendar",
      "User-friendly dashboard"
    ],
    github: "https://github.com/Flosse02/smarthome"
  }
];