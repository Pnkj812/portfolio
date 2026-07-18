import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'pdashoni1@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi PANKAJ SINGH, I am reaching out to you because...',

    whatsapp: 'https://wa.me/917302875671',
};

export const SOCIAL_LINKS = [
    { name: 'GitHub', url: 'https://github.com/Pnkj812' },
    {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/pankaj-singh-3969692a4/',
    },
    { name: 'Instagram', url: 'https://www.instagram.com/pnkjdashoni/' },
    { name: 'LeetCode', url: 'https://leetcode.com/u/Pankaj18th/' },
];

export const MY_STACK = {
    frontend: [
        {
            name: 'JavaScript',
            icon: '/logo/js.png',
        },
        {
            name: 'TypeScript',
            icon: '/logo/ts.png',
        },
        {
            name: 'React',
            icon: '/logo/react.png',
        },
        {
            name: 'Next.js',
            icon: '/logo/next.png',
        },
        {
            name: 'Redux',
            icon: '/logo/redux.png',
        },
        {
            name: 'Tailwind CSS',
            icon: '/logo/tailwind.png',
        },
        {
            name: 'GSAP',
            icon: '/logo/gsap.png',
        },
        {
            name: 'Framer Motion',
            icon: '/logo/framer-motion.png',
        },
        {
            name: 'Sass',
            icon: '/logo/sass.png',
        },
        {
            name: 'Bootstrap',
            icon: '/logo/bootstrap.svg',
        },
    ],
    backend: [
        {
            name: 'Node.js',
            icon: '/logo/node.png',
        },
        {
            name: 'NestJS',
            icon: '/logo/nest.svg',
        },
        {
            name: 'Express.js',
            icon: '/logo/express.png',
        },
    ],
    database: [
        {
            name: 'MySQL',
            icon: '/logo/mysql.svg',
        },
        {
            name: 'MongoDB',
            icon: '/logo/mongodb.svg',
        },
    ],
    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'Docker',
            icon: '/logo/docker.svg',
        },
        {
            name: 'AWS',
            icon: '/logo/aws.png',
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'AI Travel Planner',
        slug: 'ai-travel-planner',
        liveUrl: 'https://wanderai-trip-planner-pankaj.netlify.app/',
        year: 2026,
        description: `
            <ul>
                <li>Designed and developed an AI-powered, full-stack travel planning platform using Node.js, Express.js, and MongoDB, following RESTful API and modular service design principles.</li>
                <li>Integrated multiple external APIs (Google Maps, Places, OpenWeather, OpenAI) to deliver real-time, data-driven travel recommendations and itinerary generation.</li>
                <li>Built personalized, day-wise trip planning logic based on user budget, interests, and travel duration.</li>
                <li>Implemented JWT-based authentication, trip persistence, and a responsive dashboard UI for an end-to-end user experience.</li>
                <li>Performed manual and exploratory testing of API endpoints and UI flows; logged and tracked defects to ensure stable, production-ready releases.</li>
            </ul>
        `,
        role: 'Full-Stack Developer',
        techStack: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'Google Maps API',
            'OpenWeather API',
            'OpenAI API',
        ],
        thumbnail: '/projects/thumbnail/ai-travel-planner-hover.png',
        longThumbnail: '/projects/thumbnail/ai-travel-planner.png',
        images: ['/projects/thumbnail/ai-travel-planner.png'],
    },
    {
        title: 'Campus Connect',
        slug: 'campus-connect',
        liveUrl: 'https://campus-connect-chi-seven.vercel.app/login',
        year: 2026,
        description: `
            <ul>
                <li>Designed and developed a full-stack MERN application to support student interaction, collaboration, and community discussions on a single platform.</li>
                <li>Implemented secure authentication using <strong>OTP</strong> and <strong>JWT</strong> to manage sign-in flows and protected user access.</li>
                <li>Built backend <strong>REST APIs</strong> for posts, likes, comments, and Q&amp;A discussions, enabling modular feature development and consistent data exchange.</li>
                <li>Integrated <strong>Socket.IO</strong> to deliver real-time chat functionality for low-latency user communication.</li>
                <li>Structured backend routes and database interactions to support efficient data handling and maintainable application logic.</li>
                <li>Developed responsive user-facing interfaces in React.js to improve usability across core content and communication workflows.</li>
            </ul>
        `,
        role: 'MERN Stack Developer',
        techStack: [
            'MongoDB',
            'Express.js',
            'React.js',
            'Node.js',
            'Socket.IO',
        ],
        thumbnail: '/projects/thumbnail/campus-connect-hover.svg',
        longThumbnail: '/projects/images/campus-connect-login.png',
        images: ['/projects/images/campus-connect-login.png'],
    },
    {
        title: 'Vignaharta Events',
        slug: 'vignaharta-events',
        liveUrl: 'https://nimble-khapse-0434cf.netlify.app/',
        year: 2026,
        description:
            'A responsive event-services website created to present Vignaharta Events, its offerings, and contact information through a clear and engaging user experience.',
        role: 'Frontend Developer',
        techStack: ['React', 'Vite', 'Responsive Design'],
        thumbnail: '/projects/thumbnail/vignaharta-events-exact.png',
        longThumbnail: '/projects/thumbnail/vignaharta-events-exact.png',
        images: ['/projects/thumbnail/vignaharta-events-exact.png'],
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'Frontend Developer',
        company: 'Tnnova (Remote)',
        duration: 'April 2026 - Present',
    },
    {
        title: 'MernStack Developer',
        company: 'TechVeda (Remote)',
        duration: 'Sep 2023 - Feb 2024',
    },
];
