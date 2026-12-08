export const email = 'emadahmed7427@gmail.com';

export type Project = {
  name: string;
  kind: string;
  sub: string;
  desc: string;
  tags: string[];
  color: string;
  headline: string;
  metric: string;
  image: string;
  url: string;
};

export const projects: Project[] = [
  {name:'Bandage Clothing Store',kind:'Full-stack',sub:'Full-stack e-commerce platform',desc:'An independently built storefront with sign-up, login, payment processing and shopping functionality.',tags:['E-commerce','Authentication','Full-stack','Payments'],color:'bandage',headline:'A complete shopping experience.',metric:'Full-stack',image:'/Bandage.PNG',url:''},
  {name:'Nexxa Cars',kind:'Creative development',sub:'Automotive blog',desc:'A car blogging website built with Next.js and GSAP, with smooth motion and a focus on the frontend experience.',tags:['Next.js','GSAP','Blog','Motion'],color:'nexxa',headline:'Built for the love of cars.',metric:'GSAP',image:'/Nexxa.png',url:''},
  {name:'Presh Clothing Store',kind:'Next.js 15',sub:'Mini e-commerce website',desc:'A modern clothing store with cart functionality, dynamic routing and state management.',tags:['Next.js 15','E-commerce','Cart'],color:'presh',headline:'Everyday style, simply.',metric:'Next.js',image:'',url:''},
  {name:'A Website of Quotes',kind:'Web application',sub:'Milestone 3 — Quarter 2',desc:'A dynamic Next.js application with authentication and data fetched from an IP-based API.',tags:['Next.js','API','Authentication'],color:'quotes',headline:'Words worth discovering.',metric:'API',image:'/Quotes.PNG',url:''},
  {name:'WorkZap',kind:'Job marketplace',sub:'Find jobs and hire experts',desc:'A modern job marketplace for discovering opportunities, connecting with employers and posting jobs.',tags:['Next.js','Job Search','Marketplace','Responsive'],color:'workzap',headline:'Find talent. Find opportunity.',metric:'Marketplace',image:'/workzap.PNG',url:'https://workzap-psi.vercel.app/'}
];

export const services = [
  ['Web design','Responsive interfaces built around clarity, structure and a strong visual identity.'],
  ['Development','Full-stack applications with modern React, Next.js and backend integrations.'],
  ['UI/UX','Thoughtful layouts, accessible interactions and considered user journeys.'],
  ['E-commerce','Product pages, carts, authentication and checkout functionality.'],
  ['Care & support','Technical improvements, maintenance and performance reviews by arrangement.']
] as const;

export const tools = ['JavaScript','TypeScript','Next.js','React','GSAP','Motion','Tailwind CSS','Lenis','HTML/CSS','Git/GitHub','Node.js','Express','PostgreSQL','REST','Vitest','Jest','Postman','Figma','UX/UI Design','Python','MongoDB'];

export const steps = [
  ['01','Discover','Define the audience, goals, requirements and technical scope.'],
  ['02','Design','Plan the interface, layout, responsive states and interactions.'],
  ['03','Build','Develop the frontend, backend and integrations, then test.'],
  ['04','Launch & grow','Deploy, review performance and refine the experience.']
] as const;

export const faqs = [
  ['How do I get started?','Send me a short email with your project and goals.'],
  ['How involved do I need to be during the project?','We agree on requirements and review key stages together.'],
  ['How long does it take to build a website?','The schedule depends on the scope, features and content.'],
  ['Do you provide support after launch?','Maintenance and support can be agreed before starting.'],
  ['Do you build responsive and e-commerce websites?','Yes, my existing portfolio includes responsive interfaces and e-commerce projects.'],
  ['Do you work with international clients?','I am based in Pakistan and open to discussing remote collaboration.']
] as const;
