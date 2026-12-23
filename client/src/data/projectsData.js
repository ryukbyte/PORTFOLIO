
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const MEDIA = '/media/projects';

const dinecomImages = [
    '1.png', '2.png', '3.png', '4.png', '5.png', '7.png',
    '9.png', '10.png', '12.png', '13.png', '14.png',
    '14-1.png', '18.png', '21.png', '22.png', '23.png', '24.png',
].map((file) => `${MEDIA}/dinecom/screenshots/${file}`);

const frameflowImages = [
    'ff_b_p.png',
    'ff_b1.png',
    'ff_b2.png',
    'ff_b3.png',
    'ff_b4.png',
    'ff_1.png',
    'ff_2.png',
    'ff_3.png',
    'ff_4.png',
    'ff_c1.png',
    'ff_c2.png',
    'ff_t1.png',
    'ff_t2.png',
    'ff_t3.png',
    'ff_k1.png',
    'ff_k2.png',
    'ff_k3.png',
].map((file) => `${MEDIA}/frameflow/screenshots/${file}`);

const mayaImages = [
    'M1.jpg', 'M2.jpg', 'M3.jpg', 'M4.jpg',
    'y1.jpeg', 'y2.jpeg', 'y3.jpeg', 'y4.jpeg', 'y5.jpeg',
    'a1.jpeg', 'a2.jpeg', 'a3.jpeg', 'a4.jpeg',
    'a5.jpeg', 'a6.jpeg', 'a7.jpeg',
    's1.jpg', 's2.jpg', 's3.jpg', 's5.jpg',
    'd1.jpg', 'd2.jpg', 'd3.jpg', 'd4.jpg',
].map((file) => `${MEDIA}/3d-design/maya-renders/${file}`);

const baylineImages = [
    'model1.jpg',
    'model2.jpg',
    'whole2.png',
    'whole house .jpg',
    '1.png',
    '2.png',
    '3.png',
    '4.png',
    '5.png',
    '6.png',
    '7.png',
    '8.png',
    'crt1.png',
    'crt3.png',
    'crt5.png',
].map((file) => `${MEDIA}/bayline-habitat-villa/renders/${encodeURIComponent(file)}`);

const baylinePlans = [
    'cluster-1.png',
    'cluster2.png',
    'material layout.png',
    '2bhk.png',
].map((file) => `${MEDIA}/bayline-habitat-villa/plans/${encodeURIComponent(file)}`);

export const FALLBACK_PROJECTS = [
    {
        _id: '01',
        slug: 'interweave',
        hidden: true,
        index: '01',
        title: 'INTERWEAVE',
        category: 'Branding & Social Communication',
        year: '2026',
        role: 'Brand Strategist & Visual Designer',
        shortDescription:
            'Brand strategy and social communication for a reintegration-focused initiative.',
        coverImage:
            `${MEDIA}/icon/int.png`,
        overview:
            'Interweave SG is a community-centered initiative focused on social reintegration, empathy-driven storytelling, and accessible public communication.',
        detailedExplanation:
            'The project bridges institutional clarity with human warmth. Rather than relying on clinical or charity-heavy visual tropes, the system uses organic forms, tactile typography, and calm translucent layering to invite dialogue and reduce stigma.',
        objectivesAndApproach:
            'Create an approachable visual identity and multi-channel communication toolkit that builds trust across community partners, volunteers, and individuals navigating reintegration.',
        researchAndDevelopment:
            'Conducted stakeholder interviews, audited regional social impact campaigns, and tested visual tone across print collateral, social carousels, and community touchpoints.',
        designOutcomes:
            'Delivered a modular brand guideline, custom typographic hierarchy, social storytelling templates, and event communication assets that unified Interweave SG’s public presence.',
        gallery: [
            'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1000&q=80',
        ],
        tools: ['Figma', 'Adobe Illustrator', 'InDesign', 'Brand Strategy'],
        externalLink: 'https://www.behance.net/saravananvidula',
    },
    {
        _id: '02',
        slug: 'frameflow',
        index: '02',
        title: 'FRAMEFLOW',
        category: 'Full-Stack Web Application Development',
        year: '2026',
        role: 'Product Designer & Frontend and Backend Developer',
        shortDescription:
            'A brief-to-production collaboration platform connecting creative teams, clients and approvals.',
        coverImage: `${MEDIA}/icon/ff_icon.png`,
        overview:
            'Frameflow is a creative collaboration platform built to bring the different stages of production into one organised space. It connects creative teams, administrators and clients through a structured workflow, making project progress, communication and approvals easier to manage.',
        detailedExplanation:
            'The idea emerged from my experience working on creative projects, where client feedback, revisions and approvals often became scattered across conversations and multiple file versions. Missed corrections led to repeated explanations, delays and unnecessary friction. I wanted to explore how a more structured digital workspace could make collaboration clearer and more manageable.',
        objectivesAndApproach:
            ' developed Frameflow around four stages: Brief, Script, Client Approval and Production. Each stage represents a part of the creative process, allowing projects to move through a defined workflow rather than relying on disconnected conversations. I also designed separate Admin, Team and Client roles, giving each participant access to the information and interactions relevant to them.',
        researchAndDevelopment:
            'I translated the concept into a web application, working across interface design, frontend development and application structure. The platform includes project management, role-based access, team assignments and client approval interactions. I also integrated an AI assistant that helps users draft, refine, summarise and simplify project communications, while keeping the final review and sending process under human control.',
        designOutcomes:
            'Frameflow became a working demonstration of how structured workflows can bring greater clarity to creative collaboration. Building it pushed me beyond interface design and into thinking about system architecture, permissions, communication and technical constraints. It also helped me recognise that a functional prototype is only the beginning; understanding how people use and adopt a product in real working environments is an equally important part of product development.',
        gallery: frameflowImages,
        media: [
            {
                type: 'video',
                src: `${MEDIA}/frameflow/video/ff_v1%202.mov`,
                title: 'Frameflow — Product Walkthrough',
            },
        ],
        tools: [
            'Figma',
            'React',
            'Tailwind CSS',
            'Node.js',
            'Express',
            'MongoDB',
            'JWT',
            'AI Integration',
        ],
        externalLink: 'https://frameflow-brief-to-production.vercel.app',
    },

    {
        _id: '03',
        slug: 'blog',
        index: '03',
        title: 'BLOG PLATFORM',
        category: 'Full-Stack Web Application Development',
        year: '2024',
        role: 'Creative Technologist & Developer',

        shortDescription:
            'A personal digital space where ideas find their voice through writing, design and technology.',

        coverImage:
            `${MEDIA}/icon/pink.png`,

        overview:
            'More than a place to publish articles, this blog is a digital extension of my creative identity. It brings together personal reflections, design explorations and thoughts on the evolving relationship between creativity and technology.',

        detailedExplanation:
            'The platform was conceived as a space for curiosity and expression — an evolving collection of ideas, observations and creative perspectives. I wanted to move beyond conventional blog layouts and create an experience that makes reading feel as considered as the content itself.',

        objectivesAndApproach:
            'The goal was to create a publishing experience that balances personality with usability. I explored how typography, visual hierarchy, colour and layout could establish a distinctive editorial identity while keeping navigation intuitive and content easy to discover.',

        researchAndDevelopment:
            'I translated the visual direction into a responsive web experience, working with React, CSS and database technologies. The development process involved structuring content, building reusable layouts and exploring interactive details that make the reading experience feel more engaging.',

        designOutcomes:
            'The result is a personalised publishing platform that combines editorial design with web development. It serves as both a space to document ideas and a growing archive of creative exploration, demonstrating how technology can become a medium for personal expression.',

        gallery: [
            `${MEDIA}/blog/Blog_1.png`,
            `${MEDIA}/blog/Blog_2.png`,
        ],

        tools: ['React', 'CSS', 'MongoDB', 'JavaScript'],

        externalLink: 'https://my-y2k-blog-topaz.vercel.app',
    },
    {
        _id: '04',
        slug: 'dinecom',
        index: '04',
        title: 'DINECOM',
        category: 'UI/UX & Interactive Experience',
        year: '2024',
        role: 'UX Researcher & Interface Designer',
        shortDescription:
            'A tactile digital dining and hospitality interface designed around intuitive discovery.',
        coverImage: `${MEDIA}/dinecom/screenshots/1.png`,
        overview:
            'DineCom reimagines table-side and pre-arrival hospitality discovery with sensory visual hierarchy and effortless ordering flows.',
        detailedExplanation:
            'By reducing cognitive clutter and organizing menu exploration around dietary preferences, pacing, and shared table moments, DineCom turns a utilitarian transaction into a warm hospitality touchpoint.',
        objectivesAndApproach:
            'Simplify multi-guest browsing and customization while maintaining an elevated editorial aesthetic suited to contemporary dining spaces.',
        researchAndDevelopment:
            'Observed dining service flows, tested tap-target ergonomics in single-handed mobile use, and refined visual card contrast for ambient lighting environments.',
        designOutcomes:
            'Delivered end-to-end user flows, interactive prototypes, and a component library tailored for hospitality teams.',
        gallery: dinecomImages,
        tools: ['Figma', 'User Research', 'Prototyping', 'Interaction Design'],
        externalLink: '',
    },
    {
        _id: '05',
        slug: '3d-design',
        index: '05',
        title: '3D Design — Exploring Digital Realms',
        category: '3D Design',
        role: '3D Modelling · Interior & Exterior Visualisation · Prop Design',
        shortDescription:
            'Interior, exterior and prop visualisations exploring digital environments, spatial atmosphere and hard-surface modelling.',
        coverImage: `${MEDIA}/icon/my_icon.png`,
        overview:
            'A collection of 3D explorations developed in Autodesk Maya, investigating spatial atmosphere, material composition, architectural form and digital sculpting.',
        detailedExplanation: `
INTERIOR DESIGN — LIVING SPACE

This interior visualisation explores spatial atmosphere, lighting and material composition within a contemporary residential setting. The design develops a warm and comfortable living environment through wooden finishes, soft illumination and minimal furniture arrangement.

INTERIOR DESIGN — MODULAR KITCHEN

A functional kitchen-planning exploration balancing usability, material composition and visual identity. The spatial arrangement optimises storage, workspace accessibility and appliance placement, combining warm wooden textures with patterned wall finishes.

EXTERIOR DESIGN — BRICK STRUCTURAL STUDY

An architectural massing study using exposed brick textures and modular structural forms. The project explores rhythm, depth and visual balance through repetitive geometric elements, layered textures and volumetric composition.

INTERIOR DESIGN — HERITAGE-INSPIRED LIVING SPACE

An exploration of cinematic lighting, spatial atmosphere and environmental storytelling. Traditional interior elements meet contemporary spatial composition to create a warm and visually immersive environment.

INTERIOR DESIGN — L-SHAPED MODULAR KITCHEN

A modular kitchen exploration focused on ergonomic movement and contemporary minimalism. The L-shaped configuration integrates essential appliances and a central island or breakfast bar to connect food preparation with social interaction.

PROP DESIGN — SCI-FI WEAPON CONCEPT

A hard-surface modelling exploration focused on mechanical detailing, structural balance and silhouette development. Industrial-inspired forms, layered components and material contrast establish a futuristic game-style asset.
        `,
        objectivesAndApproach:
            'Explore digital environments through spatial composition, material exploration, lighting, architectural form and detailed 3D modelling.',
        researchAndDevelopment:
            'The six works investigate different approaches to interior visualisation, architectural massing, environmental storytelling and hard-surface modelling.',
        designOutcomes:
            'A collection of interior, exterior and prop-design visualisations developed using Autodesk Maya.',
        gallery: mayaImages,
        tools: ['Autodesk Maya'],
        externalLink: '',
    },
    {
        _id: '06',
        slug: 'bayline-habitat',
        index: '06',
        title: 'Bayline Habitat — Villa Design',
        category: 'Spatial Design',
        role: 'Spatial Planning · Architectural Layouts · 3D Visualisation',
        shortDescription:
            'A residential spatial-planning collaboration exploring functional layouts and human-centred coastal community living.',
        coverImage: `${MEDIA}/bayline-habitat-villa/renders/whole_house.jpg`,
        overview:
            'Developed in collaboration with an Architecture student as part of a residential design project, this work explored spatial layouts for a villa based on provided land details and measurements.',
        detailedExplanation:
            'With an interest in architecture and urban planning, I took the initiative to develop the spatial layouts for the villa. Based on the site measurements, I planned the 2BHK and 3BHK layouts, sketched the concepts and created 3D visualisations using SketchUp.',
        objectivesAndApproach:
            'The planning explored a contemporary coastal community that prioritises safety, openness and human-centred living. The approach considered land dimensions, circulation patterns, coastal orientation, climatic conditions and the surrounding residential context.',
        researchAndDevelopment:
            'Site conditions were considered through natural ventilation, sunlight direction, traffic movement and community interaction. The planning strategy explored child-friendly spaces, safe internal movement, open spatial zoning and controlled access points.',
        designOutcomes:
            'Developed 2BHK and 3BHK villa spatial layouts, furniture placement and 3D visualisations in SketchUp. The project explored how thoughtful spatial planning can support functionality, safety and everyday residential experiences.',
        gallery: [
            ...baylineImages,
            ...baylinePlans,
        ],
        tools: ['SketchUp'],
        externalLink: '',
    },
];

export async function fetchProjects() {
    if (!API_BASE_URL) return FALLBACK_PROJECTS;

    try {
        const response = await fetch(`${API_BASE_URL}/projects`);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status} while fetching projects`);
        }

        const data = await response.json();
        return Array.isArray(data) && data.length > 0
            ? data
            : FALLBACK_PROJECTS;
    } catch (error) {
        console.warn('Falling back to local projects dataset:', error.message);
        return FALLBACK_PROJECTS;
    }
}

export async function fetchProjectBySlug(slug) {
    if (!slug) return null;

    if (!API_BASE_URL) {
        return FALLBACK_PROJECTS.find((project) => project.slug === slug) || null;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/projects/${encodeURIComponent(slug)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP ${response.status} while fetching project "${slug}"`);
        }

        return await response.json();
    } catch (error) {
        console.warn('Falling back to local project lookup:', error.message);
        return FALLBACK_PROJECTS.find((project) => project.slug === slug) || null;
    }
}

