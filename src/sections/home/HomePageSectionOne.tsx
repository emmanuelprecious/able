import { useState, useEffect, useRef } from 'react';
import BackgroundImagePath from '../../assets/images/home-bg.png';

// Background Stars Component
const BackgroundStars = () => {
    const [stars] = useState(() => {
        return Array.from({ length: 90 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.4 + 0.1,
            duration: Math.random() * 4 + 3,
            delay: Math.random() * 5,
            moveSpeed: Math.random() * 40 + 20,
            moveX: (Math.random() - 0.5) * 100,
            moveY: (Math.random() - 0.5) * 100,
            isBlue: Math.random() < 0.35
        }));
    });

    return (
        <>
            <style>
                {stars.map((star) => `
                    @keyframes drift-${star.id} {
                        0% { transform: translate(0, 0); }
                        50% { transform: translate(${star.moveX}px, ${star.moveY}px); }
                        100% { transform: translate(0, 0); }
                    }
                `).join('')}
            </style>
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className="absolute rounded-full"
                        style={{
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            left: `${star.x}%`,
                            top: `${star.y}%`,
                            opacity: star.opacity,
                            animation: `twinkle ${star.duration}s ease-in-out infinite, drift-${star.id} ${star.moveSpeed}s ease-in-out infinite`,
                            animationDelay: `${star.delay}s`,
                            backgroundColor: star.isBlue ? 'rgba(150, 190, 255, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                            boxShadow: star.isBlue
                                ? '0 0 4px rgba(150, 190, 255, 0.9), 0 0 8px rgba(150, 190, 255, 0.7)'
                                : '0 0 3px rgba(255, 255, 255, 0.8)'
                        }}
                    />
                ))}
            </div>
        </>
    );
};

// Shooting Star Component
const ShootingStar = () => {
    const [config] = useState(() => {
        const variant = Math.floor(Math.random() * 4);
        let startX: number, startY: number, endX: number, endY: number;

        switch (variant) {
            case 0: startX = -10 + Math.random() * 10; startY = -10 + Math.random() * 10; endX = 110 + Math.random() * 20; endY = 60 + Math.random() * 20; break;
            case 1: startX = 100 + Math.random() * 20; startY = -10 + Math.random() * 10; endX = -20 - Math.random() * 20; endY = 60 + Math.random() * 20; break;
            case 2: startX = 105 + Math.random() * 15; startY = 10 + Math.random() * 30; endX = -25 - Math.random() * 15; endY = startY + 20 + Math.random() * 15; break;
            default: startX = -25 - Math.random() * 15; startY = 10 + Math.random() * 30; endX = 105 + Math.random() * 15; endY = startY + 20 + Math.random() * 15; break;
        }

        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const angle = (Math.atan2(deltaY, deltaX) * 180) / Math.PI;

        return { startX, startY, endX, endY, angle, deltaX, deltaY };
    });

    const animationId = `shoot-${Math.floor(config.startX)}-${Math.floor(config.startY)}-${Math.floor(config.angle)}`;

    return (
        <>
            <style>{`
                @keyframes ${animationId} {
                    0% { transform: translate(0, 0); opacity: 0; }
                    1% { opacity: 1; }
                    99% { opacity: 1; }
                    100% { transform: translate(${config.deltaX}vw, ${config.deltaY}vh); opacity: 0; }
                }
            `}</style>
            <div
                className="absolute pointer-events-none z-[5]"
                style={{ left: `${config.startX}vw`, top: `${config.startY}vh`, width: '6px', height: '6px' }}
            >
                <div
                    className="absolute rounded-full"
                    style={{
                        width: '3px',
                        height: '3px',
                        background: 'radial-gradient(circle, #ffffff 0%, #dfe9ff 45%, transparent 100%)',
                        boxShadow: '0 0 6px rgba(220, 235, 255, 1), 0 0 10px rgba(190, 215, 255, 0.9)',
                        transform: 'translate(-1.5px, -1.5px)',
                        animation: `${animationId} 2.4s linear`,
                        zIndex: 1,
                    }}
                />
            </div>
        </>
    );
};

const HomePageSectionOne = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [progress, setProgress] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [shootingStarKey, setShootingStarKey] = useState(0);

    // Scroll Handler for background opacity
    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;
            const scrollY = window.scrollY;
            const viewportHeight = window.innerHeight;
            // Background fades in over the first half of the viewport height or so
            let scrollP = scrollY / (viewportHeight * 0.8);
            if (scrollP > 1) scrollP = 1;
            setProgress(scrollP);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Shooting Star Reset
    useEffect(() => {
        const timer = setTimeout(() => {
            setShootingStarKey(prev => prev + 1);
        }, 15000);
        return () => clearTimeout(timer);
    }, [shootingStarKey]);

    const scrollToNext = () => {
        const nextSection = sectionRef.current?.nextElementSibling;
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({
                top: window.innerHeight * 1.5,
                behavior: 'smooth'
            });
        }
    };

    const effectiveBgOpacity = Math.max(isHovered ? 1 : 0, progress);

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-visible min-h-screen bg-black"
        >
            {/* Sticky Background - Stays fixed while content scrolls */}
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden pointer-events-none">
                {/* Background image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={BackgroundImagePath}
                        alt="background"
                        className="w-full h-full object-cover transition-opacity duration-300"
                        style={{ opacity: effectiveBgOpacity }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#191B1D]/20 to-[#191B1D] pointer-events-none" />
                </div>

                <BackgroundStars />
                <ShootingStar key={shootingStarKey} />
            </div>

            {/* Main Content Area - Relative and scrolls naturally */}
            <div className="relative z-20 w-full flex flex-col items-center mt-[-100vh]">
                {/* Centering Spacer for first viewport */}
                <div className="min-h-screen flex items-center justify-center py-20">
                    {/* Hover Target - Larger than the text to be more sensitive */}
                    <div
                        className="max-w-3xl w-full mx-auto pointer-events-auto px-4 py-12"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <div className="max-w-xl w-full text-white mx-auto space-y-8">
                            {/* Branding Line */}
                            <div className="text-left space-y-4">
                                <p className="text-xl sm:text-2xl text-gray-400 italic">From the ground beneath us to the stars above</p>
                                <div className="w-16 h-[1px] bg-white/20" />
                            </div>

                            {/* Statement Body */}
                            <div className="space-y-6 text-lg sm:text-xl leading-relaxed font-light">
                                <p>
                                    It started small - could we build this? Could we make that work? But somewhere between the late nights, the drama, the failures and small wins, the question evolved. We stopped asking if things were possible and started asking what's really impossible?
                                </p>

                                <p className="font-semibold text-2xl">
                                    The answer, we realized, is: not much.
                                </p>

                                {!isExpanded && (
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setIsExpanded(true); }}
                                        className="text-gray-400 hover:text-white transition-colors underline cursor-pointer"
                                    >
                                        read more
                                    </button>
                                )}

                                {isExpanded && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-700 pt-6 border-t border-white/10">
                                        <p>
                                            We come from a place where dreaming big wasn't always encouraged. Where building spacecraft seemed laughable and creating world-changing software felt out of reach. But we kept asking the question anyway. And the more we asked, the more we realized that the only real limitation was whether we were willing to try.
                                        </p>
                                        <p>
                                            That's why we built able.
                                        </p>
                                        <p>
                                            able isn't just a company - it's a platform for possibility. It's our answer to everyone who said something couldn't be done. Every product we create, from software tools to our everlasting dream of building spacecraft, exists because we refused to accept that "impossible" means anything real.
                                        </p>
                                        <p>
                                            We've organized everything we build around three principles: <span className="font-bold text-white">learn</span>, <span className="font-bold text-white">earn</span>, and <span className="font-bold text-white">dream</span>. These three circles form the ecosystem of what we believe fuels human possibility.
                                        </p>
                                        <div className="pl-6 border-l-2 border-white/20 space-y-4 my-8 italic">
                                            <p><span className="font-extrabold text-white">Learn</span> - because knowledge is the foundation of everything audacious</p>
                                            <p><span className="font-extrabold text-white">Earn</span> - because sustainability lets dreams become reality</p>
                                            <p><span className="font-extrabold text-white">Dream</span> - because without reaching for the stars, we'd never leave the ground</p>
                                        </div>
                                        <p>
                                            Where these three overlap is where we build. That's our Venn diagram. That's our filter for what matters.
                                        </p>
                                        <p>
                                            In mathematics, epsilon (ε) represents an arbitrarily small positive quantity - the smallest amount you can add to make something larger. That's what we do. We add epsilon to what's possible. We take what everyone thinks is the limit and push it just a little bit further. Then a little further again.
                                        </p>
                                        <p>
                                            Some people will think we're crazy. That's fine. We've heard it before.
                                        </p>
                                        <p>
                                            able exists to prove that you can just build cool stuff. That the gap between "wouldn't it be cool if..." and actually doing it is smaller than most people think. That spacecraft aren't just for governments and billionaires. That transformative software doesn't require a Stanford degree.
                                        </p>
                                        <p>
                                            This is our platform. This is our proof.
                                        </p>
                                        <p className="font-bold text-white text-3xl mt-12 pb-4">
                                            Welcome to able.
                                        </p>
                                    </div>
                                )}

                                {/* Signatures - Always at the bottom of the visible content */}
                                <div className="pt-12 flex flex-wrap gap-12">
                                    <div className="flex flex-col">
                                        <span
                                            className="text-5xl sm:text-7xl text-white h-20"
                                            style={{ fontFamily: "'Dancing Script', cursive" }}
                                        >
                                            emmanuel
                                        </span>
                                        <div className="w-full h-[1px] bg-white/30 mt-2" />
                                        <span className="text-xs uppercase tracking-[0.2em] text-gray-500 mt-2 font-semibold">Emmanuel Obaze</span>
                                    </div>

                                    <div className="flex flex-col">
                                        <span
                                            className="text-5xl sm:text-7xl text-white h-20"
                                            style={{ fontFamily: "'Dancing Script', cursive" }}
                                        >
                                            David
                                        </span>
                                        <div className="w-full h-[1px] bg-white/30 mt-2" />
                                        <span className="text-xs uppercase tracking-[0.2em] text-gray-500 mt-2 font-semibold">David Adebayo</span>
                                    </div>
                                </div>

                                {isExpanded && (
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setIsExpanded(false); }}
                                        className="mt-8 text-gray-400 hover:text-white transition-colors underline cursor-pointer block"
                                    >
                                        show less
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                    {/* Scroll Indicator - Fixed at bottom of viewport */}
                    <button
                        onClick={scrollToNext}
                        className="fixed bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center w-12 h-12 text-white hover:text-gray-400 transition-colors cursor-pointer"
                        style={{ opacity: progress > 0.5 ? 0 : (1 - progress * 2) }}
                        aria-label="Scroll down"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24" height="24" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round"
                            className="animate-bounce"
                        >
                            <path d="M12 5v14M19 12l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HomePageSectionOne;
