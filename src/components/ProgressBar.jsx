import React, { useEffect, useState } from 'react';
const ProgressBar = () => {
    const [scrollProgress, setScrollProgress] = useState(0);
    useEffect(() => {
        const handleScroll = () => {
            const windowHeight = document.documentElement.scrollHeight -
                document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            setScrollProgress(scrolled);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <div className="progress-bar" style={{ width: `${scrollProgress}%` }}></div>
    );
};
export default ProgressBar;