export const about = [
  "I'm a Computer Science & Math student at UVA with a deep interest in the intersection of software and hardware. I love exploring how things work under the hood and learning about low-level systems, and keeping up with the latest in the tech space.",
  "Beyond coding, I'm a massive sports fan—especially when it comes to basketball. I merge this passion with digital art through sports graphic design, spending my free time creating dynamic player graphics and improving my skills in Photoshop.",
  "A lot of the projects I work on have been practical and fruitful in some aspect of my life. Whether I'm automating a tedious task to make my own routine more efficient or building out a larger system, I'm driven by the desire to create solutions that are useful and speed things up."
]

export const education = [
  {
    institution: 'University of Virginia',
    degree: 'B.S. in Computer Science and B.A. in Mathematics',
    courses: [
      'CS 2100 and CS 3100 · Data Structures and Algorithms I and II',
      'CS 2120 · Discrete Mathematics and Theory I',
      'CS 2130 · Computer Systems and Organization I',
      'CS 3140 · Software Development Essentials',
      'APMA 3080 · Linear Algebra',
      'APMA 3100 · Probability',
      'APMA 2130 · Ordinary Differential Equations',
      'Calculus I–III',
    ],
    activitiesLabel: 'Campus activities',
    activities: 'Sports Analytics @ UVA, College Mentors for Kids, Wahoops, ML @ UVA, HooHacks, Google Developer Club, and Claude Developer Club.',
  },
  {
    institution: 'Heritage High School',
    degree: 'Advanced Studies Diploma',
    gpa: '4.47/4.0',
    courses: [
      'AP Computer Science A and Web Development',
      'AP Calculus BC and AP Statistics',
      'Dual Enrollment Physics I and II, AP Physics C: Mechanics, and AP Chemistry',
      'AP Microeconomics and AP Macroeconomics',
      'AP English Language and Composition',
    ],
    activitiesLabel: 'Clubs and leadership',
    activities: 'I served as president of the Computer Science Honor Society and coordinated meetings for the Science National Honor Society. I also participated in the National Honor Society, Engineering Club, and CyberPatriot.',
  },
]

export const programs = [
  {
    title: 'Estimathon',
    date: 'November 2026',
    description: 'Placed 1st out of 30 teams by estimating tight intervals that contained the correct answers to 13 Fermi problems in 30 minutes.',
  },
  {
    title: 'Akuna Capital Options 201',
    date: 'October 2026',
    description: 'Accepted into a cohort of 70 for a virtual course on options pricing, volatility, and trading.',
  },
  {
    title: 'Jane Street Mystery Planet',
    date: 'July 2026',
    description: 'Placed fourth at an invitation-only puzzle competition and market simulation at Jane Street’s New York office. My team solved logic puzzles and developed trading strategies around how other participants set prices.',
  },
]

export const skills = [
  ['Languages', 'Python, Java, C, C++, SQL, MATLAB, HTML, CSS, LaTeX'],
  ['Frameworks and libraries', 'React, Node.js, Express, pandas, NumPy, Matplotlib'],
  ['Tools and technologies', 'Git, GitHub, Google Cloud, Google Apps Script, Firebase, JUnit, REST APIs, WebSockets, CI/CD, AI agents, large language models'],
]

export const work = [
  {
    role: 'Software Engineering Intern · ArcIn and Applicare',
    company: 'Arcturus Technologies',
    period: 'Jun–Aug 2026',
    description: `Saved over $2,000 in API costs for ArcIn, a chatbot for the Applicare application performance monitoring platform. I moved inference to Azure-hosted models. SQLCoder turned questions into SQL, and Qwen and Kimi K3 summarized the results in plain English through Ollama.

Improved query accuracy so federal, telecom, and healthcare clients received answers grounded in their data. Caching results, tuning slow queries, and simplifying complex requests made queries return results 20% faster.

Redesigned Applicare dashboards to bring related metrics into a single view.`,
  },
  {
    role: 'Software Engineering Intern · Internal Trading',
    company: 'Arcturus Technologies',
    period: 'Jun–Aug 2024',
    description: `Improved stock price prediction accuracy by 15% with a logistic regression classifier trained on price and volume data from Yahoo Finance.

Built a Python backtesting engine to test trading strategies with Monte Carlo simulations and historical bootstrapping. It calculated Sharpe ratios, drawdowns, and confidence intervals, cutting analysis time from hours to minutes.`,
  },
  {
    role: 'Tutor',
    company: 'Mathnasium',
    period: '2022–2025',
    description: 'Tutored more than 200 students in math through Calculus II. I identified gaps in each student’s understanding and tailored lessons around them. More than 100 students improved their exam grades by at least 20%.',
  },
]

export const projects = [
  {
    title: 'Course Spot Bot',
    description: [
      "A Python script that monitors UVA course enrollment through the actual SIS API and sends real-time Discord or email notifications when spots open up in your tracked classes.",
      "Developed a site with a dashboard so the bot and system is easier for me (and others whom I give password access) to use.",
    ],
    tech: ['Python', 'Google Cloud Run', 'Cloud Scheduler', 'UVA SIS API'],
    demo: 'https://sis-spot-bot.vercel.app/',
    github: 'https://github.com/RohanB2/SIS-Enrollment-Sniper',
  },
  {
    title: 'JSON Validator',
    description: [
      "Built a lightweight, robust JSON validator in C++ capable of parsing and verifying the structural integrity of JSON data strings against standard formatting rules.",
      "Implemented a lexer and recursive parser to accurately tokenize and validate JSON objects, arrays, and primitive data types, ensuring optimal execution performance.",
    ],
    tech: ['C++23'],
    github: 'https://github.com/RohanB2/SimpleJSON-Validator',
  },
  {
    title: 'Terminal Socket Chat Server',
    description: [
      "Built a terminal-based, full-duplex chat application in C that functions natively as either a client or host server.",
      "Handled standard input and network data by writing an event loop around the poll() system call, allowing for concurrent reading and writing without thread blocking.",
      "Implemented unbuffered I/O and strict connection state handling to ensure messages display instantly and connections terminate cleanly without memory leaks.",
    ],
    tech: ['C', 'POSIX sockets', 'TCP/IP'],
  },
  {
    title: 'Music Agenda',
    description: [
      "A premium macOS app for tracking your album listening journey. Search Apple Music's catalog, build your personal listening agenda, and track your progress song by song.",
    ],
    tech: ['Swift', 'SwiftUI', 'iTunes API', 'Xcode'],
    github: 'https://github.com/RohanB2/MusicAgenda',
  },
]

export interface DesignItem {
  id: string;
  src: string;
  alt: string;
  link?: string;
}

export const designs: DesignItem[] = [
  {
    // Use the s3 links from Behance projects by just inspect element, or put them in assets folder.
    // Links work better.

    // No link, will open in fullscreen viewer

    id: 'design-1',
    src: '/assets/GrunlohCountdown.png',
    alt: 'Johann Grunloh countdown graphic',
  },
  {
    id: 'design-2',
    src: '/assets/ChristianHarmon.png',
    alt: 'Christian Harmon countdown graphic',
  },
  {
    id: 'design-3',
    src: '/assets/SamLewisCountdown.png',
    alt: 'Sam Lewis countdown graphic',
  },
  {
    id: 'design-4',
    src: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/899641250714081.6a25f2ced4065.png',
    alt: '2026 UVA men’s tennis All-ACC and Player of the Year honors',
    link: 'https://www.behance.net/gallery/250714081/UVA-Mens-Tennis-2026'
  },
  {
    id: 'design-5',
    src: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/4ecf0c250759347.6a26ec76e5df5.png',
    alt: 'Malik Thomas countdown graphic',
    link: 'https://www.behance.net/gallery/250759347/Malik-Thomas-Countdown?platform=direct'
  },
  {
    id: 'design-6',
    src: '/assets/DCRafaChamp.png',
    alt: 'DC Open concept poster featuring Rafa Jódar',
  },
  {
    id: 'design-7',
    src: '/assets/Brunson-NYK-Poster-W-Circles.png',
    alt: '“Brunson Burner” poster for the 2024–25 Knicks season'
  },
  {
    id: 'design-8',
    src: '/assets/Apple-Airpods-2-Advertisment.png',
    alt: 'Second-generation Apple AirPods ad concept'
  },
  {
    id: 'design-9',
    src: '/assets/never-will-be-design.png',
    alt: '“Never Will Be” experimental graphic'
  },
  {
    id: 'design-10',
    src: '/assets/Experimental-Gradiant.png',
    alt: 'Experimental Gradients'
  },
  {
    id: 'design-11',
    src: '/assets/Steelseries-Arctis-9X.png',
    alt: 'Arctis 9X Advertisement'
  },
  {
    id: 'design-12',
    src: '/assets/Naive-Rumble-Twitter-Header.png',
    alt: 'Rumble Twitter Header'
  },
    {
    id: 'design-13',
    src: '/assets/Greenzy-Twitter-Header-Gradient.png',
    alt: 'Gradient Twitter header for Greenzy'
  },
  {
    id: 'design-14',
    src: '/assets/Parallel-Arno-Twitter-Header.png',
    alt: 'Arno Twitter Header'
  }
]
