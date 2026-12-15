
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { aboutContent } from '../content/aboutContent';
import GlassPanel from './ui/GlassPanel';
import './AboutSection.css';

const ease = [0.22, 1, 0.36, 1];

function SectionLabel({ children }) {
    return <p className="about-section__label">{children}</p>;
}

function EntryList({ items = [], type }) {
    if (!items.length) return null;

    return (
        <div className={`about-entries about-entries--${type}`}>
            {items.map((item, index) => (
                <div className="about-entry" key={item.id || index}>
                    {type === 'recognition' ? (
                        <>
                            <h4>{item.title}</h4>
                            {(item.issuer || item.date) && (
                                <span className="about-card__meta">
                                    {[item.issuer, item.date].filter(Boolean).join(' · ')}
                                </span>
                            )}
                        </>
                    ) : (
                        <>
                            <h4>{item.organization || item.title}</h4>
                            {item.period && (
                                <span className="about-card__meta">{item.period}</span>
                            )}
                            {item.bullets?.length > 0 && (
                                <ul>
                                    {item.bullets.map((bullet, bulletIndex) => (
                                        <li key={bulletIndex}>{bullet}</li>
                                    ))}
                                </ul>
                            )}
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default function AboutSection() {
    const experience = aboutContent.experience || [];
    const volunteering = aboutContent.volunteering || [];
    const awards = aboutContent.awards || [];
    const leadership = aboutContent.leadership || [];
    const skills = aboutContent.skills || aboutContent.competencies || [];

    const filmWorks = [
        {
            title: 'Hygiene',
            type: 'Public Service Announcement',
            credits: 'Editing · VFX · SFX',
            url: 'https://drive.google.com/file/d/1MEbksbqEzkda-0-DJFTO0ndVNIDKsl7b/view?usp=drive_link',
        },
        {
            title: 'Kanmani',
            type: 'Short Film',
            credits: 'Story · Direction · Editing · Acting · SFX',
            url: 'https://drive.google.com/file/d/1PKFZH5I_xh9Et-gBeYbg_vcvb38CG8r7/view?usp=drive_link',
        },
        {
            title: 'NIKE',
            type: 'Mock Commercial',
            credits: 'Direction · Screenplay · Concept · Editing · SFX · VFX',
            url: 'https://drive.google.com/file/d/1gB1ld-E7s5b5c4MqN9CAtgVJWtK1Miyq/view?usp=drive_link',
        },
        {
            title: 'Test',
            type: 'Montage',
            credits: 'Cinematography · Cameo · Editing · Concept',
            url: 'https://drive.google.com/file/d/1BVsSrm_X4FQvacBCxn2As32yCf8dniOs/view?usp=drive_link',
        },
    ];

    return (
        <section id="about" className="about-section">

            {/* Profile: information on left, portrait on right */}

            <motion.div
                className="about-section__profile"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.75, ease }}
            >
                <div className="about-section__content">
                    <SectionLabel>01 / ABOUT ME</SectionLabel>

                    <h2 className="about-section__headline">
                        {aboutContent.headline}
                    </h2>

                    <p className="about-section__bio">
                        I work across visual communication, design and technology,
                        exploring how ideas can become meaningful human experiences.
                        My practice moves between digital interfaces, visual storytelling,
                        spatial thinking and creative experimentation.
                    </p>

                    <GlassPanel className="about-card about-card--education">
                        <SectionLabel>EDUCATION</SectionLabel>
                        <h3>B.Sc. Visual Communication</h3>
                        <p>DG Vaishnav College</p>
                        <span className="about-card__meta">
                            Completed · May 2026
                        </span>
                    </GlassPanel>

                    <div className="about-skills">
                        <SectionLabel>SKILLS & EXPERTISE</SectionLabel>
                        <div className="about-tags">
                            {skills.map((item, index) => {
                                const label =
                                    typeof item === 'string'
                                        ? item
                                        : item.title || item.name;

                                return label ? (
                                    <span key={item.id || label || index}>
                                        {label}
                                    </span>
                                ) : null;
                            })}
                        </div>
                    </div>

                    {/* Experience left; volunteering and recognition stacked right */}

                    <div className="about-section__support">
                        {experience.length > 0 && (
                            <GlassPanel className="about-card about-card--compact about-card--experience">
                                <SectionLabel>EXPERIENCE</SectionLabel>
                                <EntryList items={experience} type="experience" />
                            </GlassPanel>
                        )}

                        <div className="about-section__support-right">
                            {volunteering.length > 0 && (
                                <GlassPanel className="about-card about-card--compact">
                                    <SectionLabel>VOLUNTEERING</SectionLabel>
                                    <EntryList items={volunteering} type="volunteering" />
                                </GlassPanel>
                            )}

                            {awards.length > 0 && (
                                <GlassPanel className="about-card about-card--compact">
                                    <SectionLabel>RECOGNITION</SectionLabel>
                                    <EntryList items={awards} type="recognition" />
                                </GlassPanel>
                            )}
                        </div>
                    </div>
                </div>

                {/* Portrait stays inside the profile grid */}

                <div className="about-section__portrait-column">
                    <div className="about-section__portrait">
                        <img
                            src="/media/about/portrait.png"
                            alt="Portrait"
                            loading="lazy"
                        />
                    </div>

                    <span className="about-section__portrait-caption">
                        VISUAL COMMUNICATION · DESIGN · TECHNOLOGY
                    </span>
                </div>
            </motion.div>

            {/* Full-width film and motion work */}

            <motion.div
                className="about-film-section"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.75, ease }}
            >
                <GlassPanel className="about-card about-card--filmworks">
                    <SectionLabel>FILM & MOTION WORK</SectionLabel>

                    <div className="about-filmworks">
                        {filmWorks.map((work) => (
                            <a
                                key={work.title}
                                href={work.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-filmwork"
                                aria-label={`Open ${work.title} on Google Drive in a new tab`}
                            >
                                <div className="about-filmwork__heading">
                                    <h4>{work.title}</h4>
                                    <ArrowUpRight size={15} />
                                </div>

                                <span className="about-filmwork__type">
                                    {work.type}
                                </span>

                                <span className="about-filmwork__credits">
                                    {work.credits}
                                </span>

                                <span className="about-filmwork__tooltip">
                                    Opens project on Google Drive ↗
                                </span>
                            </a>
                        ))}
                    </div>
                </GlassPanel>
            </motion.div>

            {/* Leadership and initiatives */}

            {leadership.length > 0 && (
                <motion.section
                    className="about-leadership"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.75, ease }}
                >
                    <div className="about-leadership__heading">
                        <div>
                            <SectionLabel>02 / BEYOND THE CLASSROOM</SectionLabel>
                            <h3>Leadership & Initiatives<span>.</span></h3>
                        </div>

                        <p>
                            Experiences, responsibilities and initiatives
                            that have shaped my approach to collaboration.
                        </p>
                    </div>


                    <div className="about-leadership__grid">
                        {leadership.map((item, index) => (
                            <GlassPanel
                                className="about-card about-card--initiative"
                                key={item.id || index}
                            >
                                <span className="about-card__meta">
                                    {item.role}
                                </span>
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>

                                {item.skills?.length > 0 && (
                                    <div className="about-tags">
                                        {item.skills.map((skill) => (
                                            <span key={skill}>{skill}</span>
                                        ))}
                                    </div>
                                )}
                            </GlassPanel>
                        ))}
                    </div>
                </motion.section>
            )}
        </section>
    );
}
