import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
    const { pathname } = useLocation();

    useLayoutEffect(() => {
        // Disable browser's default scroll restoration
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }

        // Force scroll to top with a small delay to ensure it overrides other behaviors
        const handleScroll = () => {
            window.scrollTo(0, 0);
            document.body.scrollTo(0, 0);
            document.documentElement.scrollTo(0, 0);
        };

        handleScroll();

        // Backup for race conditions
        const timer = setTimeout(handleScroll, 10);
        const timer2 = setTimeout(handleScroll, 50);

        return () => {
            clearTimeout(timer);
            clearTimeout(timer2);
        };
    }, [pathname]);

    return null;
}
