import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenis } from '@/components/lenisContext';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const lenisRef = useLenis();

  useEffect(() => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, lenisRef]);

  return null;
}
