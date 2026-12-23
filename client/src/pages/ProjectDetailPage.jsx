
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';

import { fetchProjectBySlug } from '../data/projectsData';
import './ProjectDetailPage.css';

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
                if (active) setLoading(false);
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

    const allMedia = getMedia(project);

    // Keep images and videos separate so the image sequence
    // can be arranged independently from the walkthrough video.
    const images = allMedia.filter(
        (item) => getMediaType(item) === 'image'
    );

    const videos = allMedia.filter(
        (item) => getMediaType(item) === 'video'
    );

    const sections = [
        {
            title: 'Overview',
            content: project.overview,
        },
        {
            title: 'The Idea',
            content: project.detailedExplanation,
        },
        {
            title: 'Concept & Development',
            content: project.objectivesAndApproach,
        },
        {
            title: 'Design & Implementation',
            content: project.researchAndDevelopment,
        },
        {
            title: 'Outcome & Reflection',
            content: project.designOutcomes,
        },
    ].filter((section) => section.content);

    const renderNarrative = (items, startIndex) => (
        <section className="project-narrative">
            {items.map((section, index) => (
                <article
                    className="project-narrative-section"
                    key={section.title}
                >
                    <span className="project-section-number">
                        {String(startIndex + index + 1).padStart(2, '0')}
                    </span>

                    <div>
                        <h2>{section.title}</h2>
                        <p>{section.content}</p>
                    </div>
                </article>
            ))}
        </section>
    );

    const renderImageGroup = (items, startIndex) => {
        if (!items.length) return null;

        return (
            <section className="project-gallery">
                <div className="project-media-grid">
                    {items.map((item, index) => (
                        <figure
                            className="project-media"
                            key={`${item.src}-${startIndex + index}`}
                        >
                            <img
                                src={item.src}
                                alt={
                                    item.title ||
                                    `${project.title} visual ${startIndex + index + 1}`
                                }
                                loading="lazy"
                            />

                            {item.title && (
                                <figcaption>{item.title}</figcaption>
                            )}
                        </figure>
                    ))}
                </div>
            </section>
        );
    };

    return (
        <main className="project-detail-page">
            <div className="project-detail-container">

                <Link
                    to="/"
                    state={{ scrollTo: 'selected-works' }}
                    className="project-back-link"
                >
                    <ArrowLeft size={15} />
                    BACK TO SHOWCASE
                </Link>

                {/* PROJECT INTRODUCTION */}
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

                    {(project.externalLink || project.slug === 'frameflow') && (
                        <a
                            href={
                                project.slug === 'frameflow'
                                    ? 'https://frameflow-brief-to-production.vercel.app'
                                    : project.externalLink
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-external-link"
                        >
                            VISIT LIVE PROJECT
                            <ExternalLink size={14} />
                        </a>
                    )}
                </header>

                {/* FIRST TWO IMAGES */}
                {renderImageGroup(images.slice(0, 2), 0)}

                {/* FIRST TWO TEXT SECTIONS */}
                {renderNarrative(sections.slice(0, 2), 0)}

                {/* SECOND TWO IMAGES */}
                {renderImageGroup(images.slice(2, 4), 2)}

                {/* NEXT TWO TEXT SECTIONS */}
                {renderNarrative(sections.slice(2, 4), 2)}

                {/* REMAINING IMAGES */}
                {images.length > 4 && (
                    <section className="project-gallery">
                        <div className="project-gallery-heading">
                            <span className="project-eyebrow">
                                SELECTED VISUALS
                            </span>
                            <h2>The Process.</h2>
                        </div>

                        <div className="project-media-grid">
                            {images.slice(4).map((item, index) => (
                                <figure
                                    className="project-media"
                                    key={`${item.src}-${index + 4}`}
                                >
                                    <img
                                        src={item.src}
                                        alt={
                                            item.title ||
                                            `${project.title} visual ${index + 5}`
                                        }
                                        loading="lazy"
                                    />

                                    {item.title && (
                                        <figcaption>{item.title}</figcaption>
                                    )}
                                </figure>
                            ))}
                        </div>
                    </section>
                )}

                {/* FINAL TEXT SECTION */}
                {renderNarrative(sections.slice(4), 4)}

                {/* PROJECT WALKTHROUGH VIDEOS */}
                {videos.length > 0 && (
                    <section className="project-gallery">
                        <div className="project-gallery-heading">
                            <span className="project-eyebrow">
                                PROJECT WALKTHROUGH
                            </span>
                            <h2>See it in motion.</h2>
                        </div>

                        <div className="project-media-grid">
                            {videos.map((item, index) => (
                                <figure
                                    className="project-media project-media--video"
                                    key={`${item.src}-${index}`}
                                >
                                    <video
                                        src={item.src}
                                        controls
                                        playsInline
                                        preload="metadata"
                                        aria-label={
                                            item.title ||
                                            `${project.title} walkthrough`
                                        }
                                    />

                                    {item.title && (
                                        <figcaption>{item.title}</figcaption>
                                    )}
                                </figure>
                            ))}
                        </div>
                    </section>
                )}

                {/* BOTTOM NAVIGATION */}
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
