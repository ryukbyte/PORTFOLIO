
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { site } from '../content/siteContent';
import useScrollToSection from '../hooks/useScrollToSection';
import ResumeButton from './ResumeButton';
import './Navbar.css';

const SECTION_LINKS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'showcase', fallbackId: 'selected-works', label: 'Showcase' },
];

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const scrollToSection = useScrollToSection();

    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [indicator, setIndicator] = useState({ left: 0, width: 0 });

    const linksRef = useRef(null);
    const linkRefs = useRef({});

    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);

            if (!isHome) return;

            const activationLine = window.innerHeight * 0.4;
            let current = 'home';

            SECTION_LINKS.forEach((item) => {
                const element =
                    document.getElementById(item.id) ||
                    (item.fallbackId
                        ? document.getElementById(item.fallbackId)
                        : null);

                if (element && element.getBoundingClientRect().top <= activationLine) {
                    current = item.id;
                }
            });

            setActiveSection(current);
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, [isHome, location.pathname]);

    useEffect(() => {
        if (!isHome) {
            setIndicator({ left: 0, width: 0 });
            return;
        }

        const activeLink = linkRefs.current[activeSection];
        const linksContainer = linksRef.current;

        if (!activeLink || !linksContainer) return;

        const linkRect = activeLink.getBoundingClientRect();
        const containerRect = linksContainer.getBoundingClientRect();

        setIndicator({
            left: linkRect.left - containerRect.left,
            width: linkRect.width,
        });
    }, [activeSection, isHome]);

    const handleNavSectionClick = (event, item) => {
        event.preventDefault();

        const targetId =
            document.getElementById(item.id)
                ? item.id
                : item.fallbackId || item.id;

        setActiveSection(item.id);

        if (!isHome) {
            navigate(`/#${targetId}`);
            return;
        }

        scrollToSection(targetId);
    };

    const handleContactClick = (event) => {
        event.preventDefault();

        if (!isHome) {
            navigate('/#contact-footer');
            return;
        }

        scrollToSection('contact-footer');
    };

    return (
        <header className="navbar-header">
            <nav
                aria-label="Primary Navigation"
                className={`glass-pill navbar__pill ${isScrolled ? 'navbar__pill--scrolled' : ''}`}
            >
                <Link to="/" className="navbar__brand">
                    <span className="navbar__dot" aria-hidden="true" />
                    <span>{site.wordmark}</span>
                </Link>

                <ul className="navbar__links" ref={linksRef}>
                    {isHome && indicator.width > 0 && (
                        <motion.span
                            className="navbar__active-pill"
                            animate={{
                                x: indicator.left,
                                width: indicator.width,
                            }}
                            transition={{
                                type: 'spring',
                                stiffness: 280,
                                damping: 28,
                            }}
                        />
                    )}

                    {SECTION_LINKS.map((item) => {
                        const active = isHome && activeSection === item.id;

                        return (
                            <li key={item.id}>
                                <a
                                    ref={(element) => {
                                        linkRefs.current[item.id] = element;
                                    }}
                                    href={`/#${item.id}`}
                                    onClick={(event) =>
                                        handleNavSectionClick(event, item)
                                    }
                                    className={`navbar__link ${active ? 'navbar__link--active' : ''}`}
                                    aria-current={active ? 'location' : undefined}
                                >
                                    {item.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <div className="navbar__actions">
                    <ResumeButton />

                    <a
                        href="/#contact-footer"
                        onClick={handleContactClick}
                        className="bio-btn bio-btn--sage"
                    >
                        <span>CONTACT ME</span>
                        <ArrowDownRight
                            size={14}
                            strokeWidth={2.1}
                            aria-hidden="true"
                        />
                    </a>
                </div>
            </nav>
        </header>
    );
}
