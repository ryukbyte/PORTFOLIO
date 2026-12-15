import { useEffect, useState } from 'react';

const warnedPaths = new Set();

export default function useResumeAvailable(resumePath = '/Vidula_Saravanan_Resume.pdf') {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(resumePath, { method: 'HEAD' })
      .then((response) => {
        if (!active) return;
        const contentType = response.headers.get('content-type') || '';
        const isPdf = response.ok && contentType.toLowerCase().includes('pdf');
        setAvailable(isPdf);

        if (!isPdf && import.meta.env.DEV && !warnedPaths.has(resumePath)) {
          warnedPaths.add(resumePath);
          console.warn(
            'Add your resume PDF at client/public/Vidula_Saravanan_Resume.pdf'
          );
        }
      })
      .catch(() => {
        if (!active) return;
        setAvailable(false);
        if (import.meta.env.DEV && !warnedPaths.has(resumePath)) {
          warnedPaths.add(resumePath);
          console.warn(
            'Add your resume PDF at client/public/Vidula_Saravanan_Resume.pdf'
          );
        }
      });

    return () => {
      active = false;
    };
  }, [resumePath]);

  return available;
}
