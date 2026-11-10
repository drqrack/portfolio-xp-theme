// Real content pulled from https://chris-kofi-appiah-portfolio.vercel.app/
// and the most recent resume: Christian_Kofi_Appiah_FlowCV_Resume_2026-11-10.pdf

export const contact = {
  name: 'Chris Kofi Appiah',
  legalName: 'Christian Kofi Appiah',
  title: 'Front-end Developer & Sound Engineer',
  location: 'Accra, Ghana',
  email: 'chrisappia461@gmail.com',
  phone: '+233 55 071 6364',
  github: 'https://github.com/drqrack',
  linkedin: 'https://linkedin.com/in/chrisappia827',
  portfolio: 'https://chris-kofi-appiah-portfolio.vercel.app/',
  resumePdf: '/Christian_Kofi_Appiah_FlowCV_Resume_2026-11-10.pdf',
};

// Personal / marketing bio, as shown on the live portfolio's About page.
export const summary =
  "I'm a Front-end Developer and a Sound Engineer from Accra, Ghana, working in web development and music production. I enjoy turning complex problems into simple, beautiful and intuitive designs, and building websites that are functional, user-friendly and attractive for clients worldwide.";

// Professional profile statement, as written on the current CV.
export const profile =
  'I am a highly skilled web developer with a strong foundation in Python, TypeScript, and Dart, specializing in creating robust and scalable web applications. My expertise in networking allows me to build secure and high-performance solutions, while my problem-solving skills ensure efficient development from concept to deployment.';

export const services = [
  { name: 'Web Design', detail: 'Modern, high-quality design at a professional level.' },
  { name: 'Web Development', detail: 'High-quality site development at a professional level.' },
  { name: 'Mobile Apps', detail: 'Professional development of iOS and Android applications.' },
  { name: 'Sound Production', detail: 'High-quality sound production in any category.' },
];

// Headline skill proficiencies, as shown on the live portfolio (used for the
// "My Computer" drive visualization).
export const skills = [
  { name: 'Front-end Development', detail: 'React, Next.js, Angular, React Native, Flutter', level: 90 },
  { name: 'Programming', detail: 'Python, JavaScript, TypeScript', level: 85 },
  { name: 'Mobile Development', detail: 'React Native, Flutter', level: 80 },
  { name: 'Database Systems', detail: 'MongoDB, MySQL, Supabase', level: 75 },
];

// Detailed technical/soft skill breakdown, as listed on the current CV.
export const resumeSkills = {
  technical: [
    { label: 'Languages', detail: 'Python, JavaScript, TypeScript' },
    { label: 'Front-end Development', detail: 'Next.js, Angular, React Native, Flutter, React, Tkinter, NiceGUI' },
    { label: 'Database Systems', detail: 'MongoDB, MySQL' },
    { label: 'Back-end Development (Auth)', detail: 'Supabase, Clerk' },
  ],
  soft: [
    'Resilience and Growth Mindset',
    'Collaboration and Team Work',
    'Effective Communication',
    'Attention to Detail',
    'Empathy and User-Centric Mindset',
    'Adaptability',
  ],
};

export const experience = [
  { title: 'Front-end Developer', company: 'Mfidie', period: 'Dec 2025 - Feb 2026', location: 'Accra, Ghana', bullets: ['Building a modern blog website using Next.js and GraphQL to deliver dynamic content and enhanced user experience.', 'Implementing efficient data fetching and state management solutions to optimize website performance.'] },
  { title: 'Web Developer', company: 'DeafCanTalk', period: 'Nov 2025 - Mar 2026', location: 'Accra, Ghana', bullets: ['Developing a marketing website using React to promote the DeafCanTalk mobile application available on Google Play Store.', "Creating responsive and accessible web interfaces to effectively showcase the app's features and drive user engagement."] },
  { title: 'Front-end Developer', company: 'Farm Estates Ltd.', period: 'Oct 2025 - Dec 2025', location: 'Accra, Ghana', bullets: ['Used Flutter and Appwrite to develop an AI dashboard for Farm Estates to monitor their users and farms.'] },
  { title: 'Front-end Developer', company: 'Xtream Global Innovations Ltd.', period: 'Oct 2025 - Dec 2025', location: 'Accra, Ghana', bullets: ['Used Next.js, React and PHP to develop responsive websites for Agrispx to manage their services.', 'Designed and developed desktop and web apps using Python and modules like Tkinter and NiceGUI.'] },
  { title: 'Front-end Web Developer (Intern)', company: 'MEST Africa', period: 'Aug 2025 - Present', location: 'Accra, Ghana', bullets: ['Built a responsive landing page using HTML, CSS, and JavaScript for AppSec and other personal portfolios to showcase their work.', 'Designed and developed desktop and web apps using Python and modules like Tkinter and NiceGUI.'] },
  { title: 'IT Senior Officer', company: 'Regimanuel Concrete Products Ltd.', period: 'Oct 2024 - Jul 2025', location: 'Accra, Ghana', bullets: ['Administered and maintained IT infrastructure, equipment and network facilities, ensuring security and efficiency.', 'Ensured databases were properly secured, backed up and recovered quickly.'] },
  { title: 'Facilitator, J.H.S', company: 'ROMMA Basic School, Darkuman', period: 'Oct 2023 - Jul 2024', location: 'Accra, Ghana', bullets: ['Taught Creative Arts and Design, and Career Technology subjects.', "Taught students chess, Rubik's cube and Sudoku, and supervised musical instrument practice."] },
  { title: 'Facilitator', company: 'Grace Preparatory and J.H.S', period: 'May 2023 - Sep 2023', location: 'Accra, Ghana', bullets: ['Taught Basic Design and Technology, Creative Arts and Design, and Career Technology subjects.', 'Scheduled and conducted exams and assignments, and supervised students daily.'] },
  { title: 'Front-end Developer', company: 'ABIBECK Software Solutions', period: 'Oct 2022 - Sep 2024', location: 'Accra, Ghana', bullets: ['Collaborated with UX/UI designers to design interactive mobile applications using React Native.', 'Played a key role in an automated transport requisition and item request system built with Angular, reducing processing time by 40%.'] },
  { title: 'Information Services Specialist', company: 'Cocoa Marketing Company', period: 'Sep 2021 - Sep 2022', location: 'Tema, Ghana', bullets: ['Resolved network issues, ensuring seamless connectivity and minimal downtime.', 'Collaborated with the IT department to design and implement an automated transport requisition and item request system.'] },
  { title: 'IT Specialist', company: 'Ghana Ports and Harbour Authority', period: 'Jul 2019 - Sep 2019', location: 'Tema, Ghana', bullets: ['Conducted training sessions and ongoing support for staff during a new system rollout.', 'Worked with IT, logistics, and procurement teams to ensure the system met all user requirements.'] },
  { title: 'IT Specialist', company: 'Electricity Company of Ghana', period: 'Jun 2018 - Jul 2018', location: 'Kumasi, Ghana', bullets: ['Facilitated staff adoption of a new system and reduced transitional interruptions through training and support.'] },
];

export const education = [
  { school: 'MEST Africa', program: 'Web Development', period: 'Aug 2025 - Nov 2025', location: 'Accra, Ghana', detail: 'Relevant coursework: Python, NiceGUI, Tkinter, MongoDB, FastAPI.' },
  { school: 'University of Mines and Technology', program: 'BSc Computer Science and Engineering', period: 'Oct 2017 - Nov 2021', location: 'Tarkwa, Ghana', detail: 'Relevant coursework: Data Structures, Databases, Web Development. Project: an Automated Leave Management System built with React and Tailwind CSS.' },
  { school: 'Opoku Ware School', program: 'WASSCE - Science', period: '', location: 'Kumasi, Ghana', detail: '' },
];

export const training = [
  { name: 'AI and Robotics', provider: 'DIVE | British Council', period: 'Oct 2025 - Present', location: 'Accra, Ghana' },
  { name: 'Google Prompt Engineering', provider: 'Coursera', period: 'Nov 2025', location: 'Online' },
  { name: 'Introduction to Python', provider: 'DataCamp / MEST Africa', period: 'Aug 2025 - Sep 2025', location: 'Online' },
];

export const projects = [
  { name: 'Clinette Shipping & Logistics', category: 'Web Development', tech: 'Next.js, Supabase, MongoDB', link: 'https://clinetteshipping.com' },
  { name: 'XP Portfolio', category: 'Web Design', tech: 'React, Vite', link: 'https://chris-appiah-portfolio-xp-theme.vercel.app' },
  { name: 'DeafCanTalk', category: 'Web Development', tech: 'React, Node.js', link: 'https://deafcantalk.com' },
  { name: 'Mfidie', category: 'Web Development', tech: 'Next.js, GraphQL', link: 'https://mfidie.com' },
  { name: 'Skycore Roofing', category: 'Web Development', tech: null, link: 'https://skycoreroofing.vercel.app' },
  { name: 'Tankas App', category: 'Applications', tech: 'React, Node.js, MongoDB, Express', link: null },
  { name: 'KonXtruct', category: 'Web Development', tech: null, link: null },
  { name: 'APPSEC', category: 'Web Development', tech: 'HTML, CSS, JavaScript', link: null },
  { name: 'Portfolio - Kofi Appiah', category: 'Web Design', tech: null, link: 'https://first-portfolio-gules.vercel.app' },
  { name: 'Killa Nkcmc', category: 'Web Design', tech: null, link: null },
  { name: 'MetaSpark', category: 'Web Design', tech: null, link: null },
  { name: 'Summary', category: 'Web Development', tech: null, link: null },
  { name: 'Arrival', category: 'Web Development', tech: null, link: null },
];

export const testimonials = [
  { quote: 'Chris developed our hospital management system with exceptional attention to detail.', author: 'Dr. George A.' },
  { quote: 'Working with Chris on our e-commerce platform was a pleasure.', author: 'Genevieve Akua Saa' },
  { quote: "Chris redesigned our government department's website with impressive efficiency.", author: 'Hon. Kofi A.' },
  { quote: 'His dual expertise created a perfect synergy for our online presence.', author: 'Hydra (Music Production Studio)' },
];
