
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './ProjectShowcase.css';

function ShowcaseItem({ project }) {
    const [active, setActive] = useState(false);
    const navigate = useNavigate();

    return (
        <article
            className={`showcase-item ${active ? 'is-active' : ''}`}
            onMouseEnter={() => setActive(true)}
            onMouseLeave={() => setActive(false)}
            onFocus={() => setActive(true)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setActive(false);
                }
            }}
        >
            <motion.button
                type="button"
                className="showcase-item__image"
                onClick={() => navigate(`/projects/${project.slug}`)}
                aria-label={`View ${project.title}`}
                animate={{
                    left: active ? '27%' : '50%',
                    x: '-50%',
                    y: '-50%',
                    scale: active ? 0.9 : 1,
                }}
                transition={{
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                />
                <span className="showcase-item__image-label">
                    {project.index || 'PROJECT'}
                </span>
            </motion.button>

            <motion.div
                className="showcase-item__details"
                initial={false}
                animate={{
                    opacity: active ? 1 : 0,
                    x: active ? 0 : 30,
                }}
                transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                }}
                style={{ pointerEvents: active ? 'auto' : 'none' }}
            >
                <span className="showcase-item__category">
                    {project.category} {project.year && `— ${project.year}`}
                </span>

                <h3>{project.title}</h3>
                <p>{project.shortDescription}</p>

                {project.role && (
                    <span className="showcase-item__role">
                        {project.role}
                    </span>
                )}

                <button
                    type="button"
                    className="showcase-item__link"
                    onClick={() => navigate(`/projects/${project.slug}`)}
                    tabIndex={active ? 0 : -1}
                >
                    EXPLORE PROJECT <ArrowUpRight size={16} />
                </button>
            </motion.div>
        </article>
    );
}

export default function ProjectShowcase({ projects = [] }) {
    return (
        <section className="showcase-section" id="showcase">
            <div className="showcase-heading">
                <span>SELECTED WORK / PORTFOLIO</span>
                <h2>SHOWCASE<span>.</span></h2>
            </div>

            <div className="showcase-list">
                {projects.filter((project) => !project.hidden).map((project) => (
                    <ShowcaseItem key={project.slug} project={project} />
                ))}
            </div>
        </section>
    );
}
