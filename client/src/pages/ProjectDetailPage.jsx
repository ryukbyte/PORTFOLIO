
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

import { fetchProjectBySlug } from '../data/projectsData';
import './ProjectDetailPage.css';

// Combine videos and gallery images without losing either.
function getMedia(project) {
    const media = Array.isArray(project.media)
        ? project.media
        : [];

    const gallery = Array.isArray(project.gallery)
        ? project.gallery.map((item) =>
            typeof item === 'string'
                ? { type: 'image', src: item }
                : item
        )
        : [];

    return [...media, ...gallery].filter((item) => item?.src);
}

function getMediaType(item) {
    if (item.type) return item.type;

    const source = item.src.toLowerCase().split('?')[0];

    return /\.(mp4|mov|webm|ogg)$/.test(source)
        ? 'video'
        : 'image';
}

function ProjectDetailPage() {
    const { slug } = useParams();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadProject() {
            setLoading(true);
            setError(false);

            try {
                const data = await fetchProjectBySlug(slug);

                if (active) {
                    setProject(data);
                    setError(!data);
                }
            } catch (err) {
                console.error('Unable to load project:', err);

                if (active) {
                    setError(true);
                    setProject(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadProject();

        return () => {
            active = false;
        };
    }, [slug]);

    if (loading) {
        return (
            <main className="project-detail-state">
                <p className="project-eyebrow">LOADING PROJECT</p>
            </main>
        );
    }

    if (error || !project) {
        return (
            <main className="project-detail-state">
                <h1>Project not found.</h1>
                <Link
                    to="/"
                    state={{ scrollTo: 'selected-works' }}
                    className="project-back-link"
                >
                    <ArrowLeft size={15} />
                    BACK TO SHOWCASE
                </Link>
            </main>
        );
    }

    const mediaItems = getMedia(project);

    const narrativeSections = [
        {
            title: 'Overview',
            content: project.overview,
        },
        {
            title: 'Concept & Development',
            content: project.detailedExplanation,
        },
        {
            title: 'Objectives & Approach',
            content: project.objectivesAndApproach,
        },
        {
            title: 'Research & Development',
            content: project.researchAndDevelopment,
        },
        {
            title: 'Design Outcomes',
            content: project.designOutcomes,
        },
    ].filter((section) => section.content);

    return (
        <main className="project-detail-page">
            <div className="project-detail-container">

                {/* Back navigation */}
                <Link
                    to="/"
                    state={{ scrollTo: 'selected-works' }}
                    className="project-back-link"
                >
                    <ArrowLeft size={15} />
                    BACK TO SHOWCASE
                </Link>

                {/* Project heading */}
                <header className="project-detail-header">

                    <div className="project-detail-meta">
                        <span className="project-eyebrow">
                            {project.category}
                        </span>

                        {project.year && (
                            <span className="project-eyebrow">
                                {project.year}
                            </span>
                        )}
                    </div>

                    <h1>{project.title}</h1>

                    {project.shortDescription && (
                        <p className="project-detail-intro">
                            {project.shortDescription}
                        </p>
                    )}

                    {project.role && (
                        <p className="project-detail-role">
                            ROLE / {project.role}
                        </p>
                    )}

                    {Array.isArray(project.tools) &&
                        project.tools.length > 0 && (
                            <div className="project-tools">
                                {project.tools.map((tool, index) => (
                                    <span key={`${tool}-${index}`}>
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        )}

                    {project.externalLink && (
                        <a
                            href={project.externalLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-external-link"
                        >
                            VIEW EXTERNAL PROJECT
                            <ExternalLink size={14} />
                        </a>
                    )}
                </header>

                {/* Cover image */}
                {project.coverImage && (
                    <div className="project-cover">
                        <img
                            src={project.coverImage}
                            alt={`${project.title} project cover`}
                        />
                    </div>
                )}

                {/* Project narrative */}
                {narrativeSections.length > 0 && (
                    <section className="project-narrative">
                        {narrativeSections.map((section, index) => (
                            <article
                                className="project-narrative-section"
                                key={section.title}
                            >
                                <span className="project-section-number">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <div>
                                    <h2>{section.title}</h2>
                                    <p>{section.content}</p>
                                </div>
                            </article>
                        ))}
                    </section>
                )}

                {/* Media gallery */}
                {mediaItems.length > 0 && (
                    <section className="project-gallery">

                        <div className="project-gallery-heading">
                            <span className="project-eyebrow">
                                SELECTED VISUALS
                            </span>

                            <h2>
                                The <span>Process.</span>
                            </h2>
                        </div>

                        <div className="project-media-grid">
                            {mediaItems.map((item, index) => {
                                const type = getMediaType(item);

                                return (
                                    <figure
                                        className={`project-media ${type === 'video'
                                                ? 'project-media--video'
                                                : ''
                                            }`}
                                        key={`${item.src}-${index}`}
                                    >
                                        {type === 'video' ? (
                                            <video
                                                src={item.src}
                                                controls
                                                playsInline
                                                preload="metadata"
                                                aria-label={
                                                    item.title ||
                                                    `${project.title} video`
                                                }
                                            />
                                        ) : (
                                            <img
                                                src={item.src}
                                                alt={
                                                    item.title ||
                                                    `${project.title} visual ${index + 1}`
                                                }
                                                loading="lazy"
                                            />
                                        )}

                                        {item.title && (
                                            <figcaption>
                                                {item.title}
                                            </figcaption>
                                        )}
                                    </figure>
                                );
                            })}
                        </div>
                    </section>
                )}

                {/* Bottom navigation */}
                <div className="project-detail-bottom">
                    <Link
                        to="/"
                        state={{ scrollTo: 'selected-works' }}
                        className="project-back-link"
                    >
                        <ArrowLeft size={15} />
                        EXPLORE MORE PROJECTS
                    </Link>
                </div>

            </div>
        </main>
    );
}

export default ProjectDetailPage;
