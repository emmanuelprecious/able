import { useState, useEffect, useRef } from 'react';
import BackgroundImagePath from '../../assets/images/home-bg.png';
import { Icon, Icons } from '../../Icons';

// Background Stars Component - Independent of typing effect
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
            moveSpeed: Math.random() * 40 + 20, // Very slow movement
            moveX: (Math.random() - 0.5) * 100, // Random horizontal drift
            moveY: (Math.random() - 0.5) * 100,  // Random vertical drift
            isBlue: Math.random() < 0.35        // Some stars with a soft blue tint
        }));
    });

    return (
        <>
            <style>
                {stars.map((star) => `
                    @keyframes drift-${star.id} {
                        0% {
                            transform: translate(0, 0);
                        }
                        50% {
                            transform: translate(${star.moveX}px, ${star.moveY}px);
                        }
                        100% {
                            transform: translate(0, 0);
                        }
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


// Shooting Star Component with random direction
const ShootingStar = () => {
    const [config] = useState(() => {
        // Choose from a small set of good-looking directions
        const variant = Math.floor(Math.random() * 4);

        let startX: number;
        let startY: number;
        let endX: number;
        let endY: number;

        switch (variant) {
            // 0: Top-left → Bottom-right
            case 0:
                startX = -10 + Math.random() * 10;    // -10vw to 0vw
                startY = -10 + Math.random() * 10;    // -10vh to 0vh
                endX = 110 + Math.random() * 20;      // 110vw to 130vw
                endY = 60 + Math.random() * 20;       // 60vh to 80vh
                break;

            // 1: Top-right → Bottom-left
            case 1:
                startX = 100 + Math.random() * 20;    // 100vw to 120vw
                startY = -10 + Math.random() * 10;    // -10vh to 0vh
                endX = -20 - Math.random() * 20;      // -20vw to -40vw
                endY = 60 + Math.random() * 20;       // 60vh to 80vh
                break;

            // 2: Right → Left, slight downward arc
            case 2:
                startX = 105 + Math.random() * 15;    // 105vw to 120vw
                startY = 10 + Math.random() * 30;     // 10vh to 40vh
                endX = -25 - Math.random() * 15;      // -25vw to -40vw
                endY = startY + 20 + Math.random() * 15; // a bit lower
                break;

            // 3: Left → Right, slight downward arc
            default:
                startX = -25 - Math.random() * 15;    // -25vw to -40vw
                startY = 10 + Math.random() * 30;     // 10vh to 40vh
                endX = 105 + Math.random() * 15;      // 105vw to 120vw
                endY = startY + 20 + Math.random() * 15;
                break;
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
                    0% {
                        transform: translate(0, 0);
                        opacity: 0;
                    }
                    1% {
                        opacity: 1;
                    }
                    99% {
                        opacity: 1;
                    }
                    100% {
                        transform: translate(${config.deltaX}vw, ${config.deltaY}vh);
                        opacity: 0;
                    }
                }
            `}</style>
            <div 
                className="absolute pointer-events-none z-[5]"
                style={{
                    left: `${config.startX}vw`,
                    top: `${config.startY}vh`,
                    width: '6px',
                    height: '6px',
                }}
            >
                {/* Single tiny glowing point – no body, no bar */}
                <div 
                    className="absolute rounded-full"
                    style={{
                        width: '3px',
                        height: '3px',
                        background: 'radial-gradient(circle, #ffffff 0%, #dfe9ff 45%, transparent 100%)',
                        boxShadow:
                            '0 0 6px rgba(220, 235, 255, 1), ' +
                            '0 0 10px rgba(190, 215, 255, 0.9)',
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
    // Home Section State
    const words = ['Learn', 'Earn', 'Dream'];
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState('L');
    const [isDeleting, setIsDeleting] = useState(false);
    const [shootingStarKey, setShootingStarKey] = useState(0);
    const [isHovered, setIsHovered] = useState(false); // Track hover manually for merging logic

    // Scroll/Animation State
    const sectionRef = useRef<HTMLElement>(null);
    const [progress, setProgress] = useState(0);
    const [showExclamation, setShowExclamation] = useState(false);
    const [leftText, setLeftText] = useState("What's");
    const [rightText, setRightText] = useState("Possible");

    // Typing effect
    useEffect(() => {
        const currentWord = words[currentWordIndex];
        let timeout: ReturnType<typeof setTimeout> | undefined;

        if (!isDeleting && displayedText === currentWord) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayedText === '') {
            setIsDeleting(false);
            const nextIndex = (currentWordIndex + 1) % words.length;
            setCurrentWordIndex(nextIndex);
            setDisplayedText(words[nextIndex][0] || '');
        } else if (!isDeleting && displayedText.length < currentWord.length) {
            timeout = setTimeout(() => {
                setDisplayedText(currentWord.substring(0, displayedText.length + 1));
            }, 80);
        } else if (isDeleting && displayedText.length > 0) {
            timeout = setTimeout(() => {
                setDisplayedText(displayedText.substring(0, displayedText.length - 1));
            }, 40);
        }

        return () => {
            if (timeout) clearTimeout(timeout);
        };
    }, [displayedText, isDeleting, currentWordIndex, words]);

    const [lastScrambleTime, setLastScrambleTime] = useState(0);

    // Decoding Effect Logic
    useEffect(() => {
        const decodeThreshold = 0.9;
        const mergeThreshold = 0.97;
        const now = Date.now();
        
        // Translations/Variants
        // Nigerian/African (20%)
        const nigerianLeft = [
            "Kí ló", "Kedu", "Me ye", "Wetin", "Nso", "Uwe", "Gịnị", "Nini", "Yini"
        ];
        const nigerianRight = [
            "le ṣee", "nwere ike", "zai yiwu", "fit sup", "ekeme", "dia", 
            "ṣeé ṣe", "ga-eme", "wezekana", "kungenzeka"
        ];

        // International (80%)
        const internationalLeft = [
            "Qu'est", "Was", "Qué", "Che", "O que", // Romance/Germanic
            "Hva", "Wat", "Vad", "Hvad", "Mikä", // Nordic/Dutch/Fin
            "Chto", "Co", // Slavic
            "Nani", "Shénme", "Mwo", // Asian
            "Madha", "Kya", "Ne", "Ti" // Others
        ];
        const internationalRight = [
            "possible", "möglich", "posible", "possibile", "possível", // Romance/Germanic
            "mulig", "mogelijk", "möjligt", "mahdollista", // Nordic/Dutch/Fin
            "vozmozhno", "mozliwe", // Slavic
            "kanō", "kěnéng", "ganeung", // Asian
            "mumkin", "sambhav", "mümkün", "dynatón" // Others
        ];

        if (progress > mergeThreshold) {
            setLeftText("Anything");
            setRightText(""); // Hide the second word
        } else if (progress > decodeThreshold) {
             // Throttle the scrambling to every 100ms
             if (now - lastScrambleTime > 100) {
                // 80% International, 20% Nigerian
                const isNigerian = Math.random() < 0.2;
                
                if (isNigerian) {
                    setLeftText(nigerianLeft[Math.floor(Math.random() * nigerianLeft.length)]);
                    setRightText(nigerianRight[Math.floor(Math.random() * nigerianRight.length)]);
                } else {
                    setLeftText(internationalLeft[Math.floor(Math.random() * internationalLeft.length)]);
                    setRightText(internationalRight[Math.floor(Math.random() * internationalRight.length)]);
                }
                setLastScrambleTime(now);
            }
        } else {
            setLeftText("What's");
            setRightText("Possible");
        }
    }, [progress, lastScrambleTime]);

    // Scroll Handler for "What's Possible" transition
    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const sectionHeight = rect.height;
            const windowHeight = window.innerHeight;
            
            // Total scroll distance available (height - viewport)
            const distance = sectionHeight - windowHeight; 
            
            // Calculate progress (0 at top, 1 at bottom)
            let scrollP = -rect.top / distance;
            
            if (scrollP < 0) scrollP = 0;
            if (scrollP > 1) scrollP = 1;

            setProgress(scrollP);
            
            if (scrollP > 0.95) {
                setShowExclamation(true);
            } else {
                setShowExclamation(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Reset shooting star
    useEffect(() => {
        const timer = setTimeout(() => {
            setShootingStarKey(prev => prev + 1);
        }, 15000);
        return () => clearTimeout(timer);
    }, [shootingStarKey]);

    const scrollToNext = () => {
        window.scrollTo({
            top: window.innerHeight * 2.5, // Scroll past this long section
            behavior: 'smooth'
        });
    };

    // Calculations for "What's Possible" text movement
    // Moves from diagonal corners to center
    const leftX = -40 + (40 * progress); 
    const leftY = -40 + (32 * progress);
    const rightX = 40 - (40 * progress);
    const rightY = 40 - (32 * progress);
    
    // Opacity for "What's Possible" text
    const possibleOpacity = Math.min(1, progress * 3);

    // Fade out for "REDEFINE" text (Thanos snap effect)
    // Starts fading immediately, gone by 40% scroll
    const redefineFadeProgress = Math.min(1, progress * 2.5);
    const redefineOpacity = 1 - redefineFadeProgress;
    const redefineBlur = redefineFadeProgress * 10; // 0px to 10px blur
    const redefineScale = 1 + (redefineFadeProgress * 0.2); // Slight expansion

    // Background Opacity
    // Max of (Hover State, Scroll Progress State)
    // Scroll State: Starts at 0, goes to 1. 
    // But we want it to start at 0 (black) and go to 1 (bright) on scroll.
    // And also show on Hover.
    const scrollBgOpacity = progress; 
    const effectiveBgOpacity = Math.max(isHovered ? 1 : 0, scrollBgOpacity);

    return (
        <section 
            ref={sectionRef} 
            className="relative w-full" 
            style={{ height: '300vh' }} // Long section to scroll through
        >
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black">
                {/* Logo container */}
                <div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[200px] h-[175px] sm:w-[300px] sm:h-[262px] md:w-[400px] md:h-[350px] lg:w-[500px] lg:h-[437px] xl:w-[700px] xl:h-[611px] 2xl:w-[916.64px] 2xl:h-[799.61px] cursor-pointer group/logo"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Default logo */}
                    <div className={`absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'}`}>
                        <Icon 
                            name={Icons.AbleALogo} 
                            fill="none" 
                            stroke="#A7A6A6" 
                            strokeWidth={1} 
                            className="w-full h-full"
                        />
                    </div>
                    {/* Hover logo */}
                    <div className={`absolute inset-0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                        <Icon 
                            name={Icons.AbleALogo} 
                            fill="#A7A6A609" 
                            stroke="#A7A6A609" 
                            strokeWidth={1} 
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* Background image */}
                <div className="absolute inset-0 z-0">
                    <img 
                        src={BackgroundImagePath} 
                        alt="background" 
                        className="w-full h-full object-cover will-change-opacity"
                        style={{ opacity: effectiveBgOpacity }}
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#191B1D]/20 to-[#191B1D] pointer-events-none" />
                </div>

                <BackgroundStars />
                <ShootingStar key={shootingStarKey} />

                {/* "REDEFINE THE WAY YOU..." Text - Fades Out */}
                <div 
                    className='absolute z-20 text-white uppercase opacity-100 hidden lg:block p-0 m-0'
                    style={{
                        top: '578px',
                        left: '70px',
                        width: '646px',
                        color: '#FFFFFF',
                        textAlign: 'left',
                        fontFamily: 'ArialRoundedMt, sans-serif',
                        fontWeight: 'bold',
                        letterSpacing: '0px',
                        textTransform: 'uppercase',
                        overflow: 'visible',
                        maxWidth: 'calc(100vw - 140px)',
                        opacity: redefineOpacity,
                        filter: `blur(${redefineBlur}px)`,
                        transform: `scale(${redefineScale})`,
                        pointerEvents: redefineOpacity <= 0 ? 'none' : 'auto'
                    }}
                >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
                        <div style={{ fontSize: '70px', lineHeight: '80px', fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif', fontWeight: '700', letterSpacing: '-1px' }}>
                            REDEFINE
                        </div>
                        <div style={{ fontSize: '70px', lineHeight: '80px', fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif', fontWeight: '700', letterSpacing: '-1px' }}>
                            THE WAY
                        </div>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginTop: '8px' }}>
                            <span style={{ fontSize: '70px', lineHeight: '80px', fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif', fontWeight: '700', letterSpacing: '-1px' }}>
                                YOU
                            </span>
                            <span 
                                className='text-white capitalize inline-flex items-center justify-center'
                                style={{
                                    padding: '0',
                                    letterSpacing: '12.4px',
                                    fontSize: '62px',
                                    lineHeight: '72px',
                                    height: '72px',
                                    minWidth: '226px',
                                    display: 'inline-flex',
                                    fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif',
                                    fontWeight: '700',
                                    textShadow: '0 0 10px rgba(255, 255, 255, 0.5), 0 0 20px rgba(255, 255, 255, 0.3)'
                                }}
                            >
                                {displayedText}
                                <span className='animate-pulse ml-1'>|</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Responsive Text (Mobile) - Fades Out */}
                <div 
                    className='absolute left-4 sm:left-6 md:left-8 lg:hidden bottom-8 sm:bottom-12 md:bottom-16 z-20 max-w-[90%] sm:max-w-[80%] md:max-w-[70%]'
                    style={{
                        opacity: redefineOpacity,
                        filter: `blur(${redefineBlur}px)`,
                        transform: `scale(${redefineScale})`,
                        pointerEvents: redefineOpacity <= 0 ? 'none' : 'auto'
                    }}
                >
                     <div className='flex flex-col items-start gap-0'>
                        {/* Line 1: REDEFINE */}
                        <p className='p-0 m-0 leading-tight text-[20px] sm:text-[26px] md:text-[30px] text-white uppercase' style={{ fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif', fontWeight: '700', letterSpacing: '0px' }}>REDEFINE</p>
                        {/* Line 2: THE WAY */}
                        <p className='p-0 m-0 leading-tight text-[20px] sm:text-[26px] md:text-[30px] text-white uppercase' style={{ fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif', fontWeight: '700', letterSpacing: '0px' }}>THE WAY</p>
                        {/* Line 3: YOU + dynamic word */}
                        <div className='flex items-baseline flex-wrap gap-1 mt-1'>
                            <span className='text-[20px] sm:text-[26px] md:text-[30px] text-white uppercase' style={{ fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif', fontWeight: '700', letterSpacing: '0px' }}>YOU</span>
                            <span className='py-0.5 px-1.5 sm:py-1 sm:px-2.5 md:py-1.5 md:px-3 text-white capitalize tracking-[2px] sm:tracking-[3px] md:tracking-[4px] text-[20px] sm:text-[26px] md:text-[30px] text-center' style={{ fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif', fontWeight: '700', textShadow: '0 0 10px rgba(255, 255, 255, 0.5), 0 0 20px rgba(255, 255, 255, 0.3)' }}>{displayedText}</span>
                        </div>
                    </div>
                </div>

                {/* "What's Possible" Text - Fades In and Converges */}
                <div className="relative z-20 w-full h-full flex items-center justify-center text-white font-bold"
                    style={{ 
                        fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif',
                        pointerEvents: 'none' // Let clicks pass through
                    }}
                >
                    {/* Word 1: What's */}
                    <span 
                        style={{ 
                            transform: `translate(${leftX}vw, ${leftY}vh)`,
                            opacity: possibleOpacity,
                            zIndex: 20,
                            position: 'absolute',
                            fontWeight: 800,
                            letterSpacing: '2px',
                            marginTop: leftText === "Anything" ? '10vh' : '0'
                        }}
                        className={`will-change-transform leading-none ${leftText === "Anything" ? 'text-4xl md:text-6xl lg:text-8xl' : 'text-6xl md:text-8xl lg:text-[10rem]'}`}
                    >
                        {leftText}
                    </span>

                    {/* Word 2: Possible? / Possible! */}
                    <span 
                        style={{ 
                            transform: `translate(${rightX}vw, ${rightY}vh)`, 
                            opacity: possibleOpacity,
                            color: 'white',
                            zIndex: 20,
                            position: 'absolute',
                            marginTop: '1vh',
                            fontWeight: 800,
                            letterSpacing: '2px'
                        }}
                        className="will-change-transform text-6xl md:text-8xl lg:text-[10rem] leading-none"
                    >
                        {rightText}{!rightText && showExclamation ? '' : (showExclamation ? '!' : '?')}
                    </span>
                </div>

                {/* Scroll Indicator */}
                <button 
                    onClick={scrollToNext}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center w-12 h-12 text-white hover:text-[#A7A6A6] transition-colors cursor-pointer"
                    style={{ opacity: 1 - progress * 3 }}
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
        </section>
    );
};

export default HomePageSectionOne;
