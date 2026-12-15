import { ArrowDown } from 'lucide-react';
import useResumeAvailable from '../hooks/useResumeAvailable';
import { site } from '../content/siteContent';

export default function ResumeButton({
  className = 'bio-btn bio-btn--rose',
  children,
}) {
  const resumePath = site.contact.resumePath;
  const available = useResumeAvailable(resumePath);

  const handleClick = (event) => {
    if (!available) {
      event.preventDefault();
    }
  };

  return (
    <a
      href={resumePath}
      download="Vidula_Saravanan_Resume.pdf"
      aria-disabled={available ? undefined : 'true'}
      aria-label={available ? 'Download Resume PDF' : 'Resume coming soon'}
      title={available ? 'Download Resume PDF' : 'Resume coming soon'}
      onClick={handleClick}
      className={className}
    >
      {children || (
        <>
          <span>RESUME</span>
          <ArrowDown size={14} strokeWidth={2.1} aria-hidden="true" />
        </>
      )}
    </a>
  );
}
