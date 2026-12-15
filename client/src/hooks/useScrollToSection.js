import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function scrollToElementById(id) {
  if (!id || typeof document === 'undefined') return false;
  const target = document.getElementById(id);
  if (!target) return false;

  const rootStyles = getComputedStyle(document.documentElement);
  const navHeight = parseFloat(rootStyles.getPropertyValue('--nav-h')) || 76;
  const offset = navHeight + 20;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: reducedMotion ? 'auto' : 'smooth',
  });

  return true;
}

export default function useScrollToSection() {
  const location = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (id) => {
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
        return;
      }

      scrollToElementById(id);
    },
    [location.pathname, navigate]
  );
}
