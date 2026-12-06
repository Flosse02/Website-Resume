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
    id: "smartHomeApp",
    title: "Smarthome App",
    category: "UI/UX + Software Engineering",
    image: repoBase + "media/images/smartHomeApp.png",
    video: repoBase + "media/videos/smartHomeApp.mp4",
    successor: "",
    location: "Home",
    description: "An app to communicate with my custom smarthome device. the app allows the user to upload pets, check status of devices, upload/use recipes and make a shopping list." +
                 "The app is built using react native and communicates with the smarthome device via a REST API.",
    features: [
      "Custom Communication Protocol",
      "Communication with Smarthome Device",
      "User-friendly design"
    ],
    github: "https://github.com/Flosse02/smartHomeApp"
  },

  {
    id: "smartHomeV4",
    title: "Smarthome Device V4",
    category: "UI/UX + Electrical Engineering",
    image: repoBase + "media/images/smartHomeV4.png",
    video: repoBase + "media/videos/smartHomeV4.mp4",
    successor: "",
    location: "Home",
    description: "A basic IOT based smarthome with google calendar integration, music playback, jellyfin connectivity, recipe support and basic home automation. This is the fourth version with improved features and design. (WIP)",
    features: [
      "Split Screen made in a 9:16 ratio",
      "Weather",
      "Time and date",
      "Google Calander",
      "Pictures Tab",
      "Music Tab",
      "Home Tab",
      "Notes Tab",
      "Camera Tab",
      "Weather Tab",
      "Clock Tab",
      "Monitor Tab",
      "Jellyfin Tab",
      "Recipes Tab",
      "Settings Tab",
    ],
    github: "https://github.com/Flosse02/smartHomeV4"
  },

  {
    id: "petHealth",
    title: "Pet Health App",
    category: "UI/UX + Software Engineering",
    image: repoBase + "media/images/petHealth.png",
    video: repoBase + "media/videos/petHealth.mp4",
    successor: "",
    location: "Home",
    description: "A pet app to track, book, monitor all your pets health needs. The app allows the user to upload pets, book appointments, upload records.",
    features: [
      "User-friendly design",
      "Database integration",
      "Pet tracking and monitoring"
    ],
    github: null
  },

  {
    id: "backYardPlanner",
    title: "Backyard Planner",
    category: "UI/UX + Software Engineering",
    image: repoBase + "media/images/backYardPlanner.png",
    video: repoBase + "media/videos/backYardPlanner.mp4",
    successor: "",
    location: "Home",
    description: "A backyard planning app to help you design and organize your outdoor space, including tracking plants, gardens and pipework. The app allows the user to upload a backyard layout, add plants, and visualize the design.",
    features: [
      "User-friendly design",
      "Plant Database integration",
      "Backyard design tools"
    ],
    github: null
  },

  {
    id: "postMaster",
    title: "Post Master",
    category: "Game Design",
    image: repoBase + "media/images/postMaster.png",
    video: repoBase + "media/videos/postMaster.mp4",
    successor: "",
    location: "Home",
    description: "A cozy, open-ended 2D sim inspired by Stardew Valley, built around life as a small-town postal worker. Players can explore the town, interact with its residents, and manage their daily postal duties. The game features a dynamic world where players can influence the town's development and build relationships with its inhabitants.",
    features: [
      "2D Pixel Art",
      "Open-ended Gameplay",
      "Dynamic World",
      "Character Interaction",
      "Postal Management Mechanics"
    ],
    github: null
  },
  
  {
    id: "smartPan",
    title: "Smart Pan **ARCHIVED**",
    category: "UI/UX + Software Engineering",
    image: repoBase + "media/logos/archived.png",
    video: repoBase + "media/logos/archived.png",
    successor: "smartHomeApp",
    location: "Home",
    description: "A cooking app that communicates with the recipe page of my Smarthome device. Has been archived and replaced with the Smarthome app",
    features: [
      "Save and manage recipes",
      "Recipe Search",
      "Favourite recipes",
      "Shopping list",
      "Real-time sync",
      "Offline caching",
      "Custom theme support",
      "Clean mobile-first UI (React Native)",
    ],
    github: "https://github.com/Flosse02/smartPan"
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