import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';


import Hero from '../components/Hero';
import StatementBlock from '../components/StatementBlock';
import AboutSection from '../components/AboutSection';
import ProjectShowcase from '../components/ProjectShowcase';
import ContactFooter from '../components/ContactFooter';

import { fetchProjects, FALLBACK_PROJECTS } from '../data/projectsData';

export default function HomePage() {
    const [projects, setProjects] = useState(FALLBACK_PROJECTS);

    useEffect(() => {
        let active = true;

        fetchProjects().then((data) => {
            if (active && data) {
                setProjects(data);
            }
        });

        return () => {
            active = false;
        };
    }, []);

    return (
        <motion.main
            id="main-content"
            className="page-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            style={{ background: 'transparent' }}
        >
            <Hero />

            <StatementBlock />
            <AboutSection />


            <ProjectShowcase projects={projects} />

            <ContactFooter />
        </motion.main>
    );
}