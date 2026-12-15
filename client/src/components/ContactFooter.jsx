import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ContactFooter() {
    const contactItems = [
        {
            label: 'EMAIL',
            display: 'vidula6666@gmail.com',
            href: 'mailto:vidula6666@gmail.com',
            external: false,
        },
        {
            label: 'PHONE',
            display: '+65 8980 1981 / +91 73059 22085',
            href: 'tel:+65 89801981',
            external: false,
        },
        {
            label: 'BEHANCE',
            display: 'behance.net/saravananvidula',
            href: 'https://www.behance.net/saravananvidula',
            external: true,
        },
        {
            label: 'LINKEDIN',
            display: 'linkedin.com/in/vidula-saravanan',
            href: 'https://www.linkedin.com/in/vidula-saravanan',
            external: true,
        },
    ];

    return (
        <footer
            id="contact-footer"
            style={{
                maxWidth: '1240px',
                margin: '0 auto',
                padding: '2rem 1.5rem 4rem',
            }}
        >
            <div
                className="bio-glass-panel"
                style={{
                    padding: 'clamp(2rem, 5vw, 4rem)',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Subtle botanical ambient glow inside the translucent container */}
                <div
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        right: '-60px',
                        bottom: '-60px',
                        width: '300px',
                        height: '300px',
                        borderRadius: '50%',
                        background:
                            'radial-gradient(circle, rgba(141, 161, 138, 0.28) 0%, rgba(223, 168, 184, 0.14) 55%, transparent 75%)',
                        pointerEvents: 'none',
                    }}
                />

                <p className="eyebrow-label" style={{ marginBottom: '1rem' }}>
                    OPEN CHANNEL / CONTACT
                </p>

                <h2
                    style={{
                        fontFamily: 'var(--font-editorial)',
                        fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                        fontWeight: 600,
                        lineHeight: 1.05,
                        maxWidth: '680px',
                        marginBottom: '1.1rem',
                    }}
                >
                    Let’s make something matter.
                </h2>

                <p
                    style={{
                        fontSize: '1rem',
                        lineHeight: 1.65,
                        color: 'var(--text-charcoal-muted)',
                        maxWidth: '560px',
                        marginBottom: '2.75rem',
                    }}
                >
                    For collaborations, creative experiments, or conversations at the intersection of design
                    and technology.
                </p>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '1rem',
                        paddingTop: '2rem',
                        borderTop: '1px solid var(--glass-border-subtle)',
                    }}
                >
                    {contactItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            className="bio-btn"
                            style={{
                                borderRadius: '18px',
                                padding: '1.1rem 1.25rem',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                textTransform: 'none',
                                letterSpacing: 'normal',
                                gap: '0.4rem',
                            }}
                        >
                            <span
                                className="eyebrow-label"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    width: '100%',
                                }}
                            >
                                {item.label}
                                <ArrowUpRight size={14} />
                            </span>
                            <span
                                style={{
                                    fontSize: '0.92rem',
                                    fontWeight: 500,
                                    color: 'var(--text-charcoal)',
                                    wordBreak: 'break-word',
                                }}
                            >
                                {item.display}
                            </span>
                        </a>
                    ))}
                </div>

                <div
                    style={{
                        marginTop: '2.5rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                        fontSize: '0.75rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--text-charcoal-subtle)',
                    }}
                >
                    <span>VIDULA SARAVANAN / VISUAL COMMUNICATION × TECHNOLOGY</span>
                    <span>© {new Date().getFullYear()}</span>
                </div>
            </div>
        </footer>
    );
}