import React, { useState, useEffect } from 'react';
import PhilosophyImg from '../../assets/philosophy animation.gif';
import LearnImg from '../../assets/LEARN-2.svg';
import EarnImg from '../../assets/EARN-2.svg';
import DreamImg from '../../assets/DREAM.svg';

const TypewriterText = () => {
  const [text, setText] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');
  const [phraseIndex, setPhraseIndex] = useState(0);
  
  // The two full phrases to switch between
  const phrases = ["What comes next?", "What comes next!"];

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      const targetText = phrases[phraseIndex];
      if (text.length < targetText.length) {
        timeout = setTimeout(() => {
          setText(targetText.slice(0, text.length + 1));
        }, 100);
      } else {
        setPhase('pausing');
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => {
        setPhase('deleting');
      }, 2000);
    } else if (phase === 'deleting') {
      if (text.length > 0) {
         timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, 50); // Deleting faster than typing for better feel
      } else {
        // Done deleting, switch phrase and type again
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setPhase('typing');
      }
    }

    return () => clearTimeout(timeout);
  }, [text, phase, phraseIndex]);

  return (
    <span>
      {text}
      <span className="animate-pulse ml-1">|</span>
    </span>
  );
};

const StickySubText = ({ card }: { card: any }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
        className="w-full flex flex-col items-center justify-center sticky"
        style={{ 
            height: "45vh",
            zIndex: 0, 
            top: "15vh", 
        }}
    >
        <p 
            className={`text-black font-bold tracking-widest opacity-100 text-center px-4 break-words w-[80%] max-w-[1000px] mx-auto leading-tight 
            ${isExpanded ? '' : 'line-clamp-2'} md:line-clamp-none overflow-hidden transition-all duration-300
            ${card.subTextClassName || "text-2xl sm:text-4xl md:text-6xl uppercase"}`}
            style={{ fontFamily: card.subTextFont }}
        >
            {card.subText}
        </p>
        
        {/* Read More Button - Mobile Only */}
        {!isExpanded && (
            <button
                className="mt-4 text-sm font-bold border-b-2 border-black md:hidden transition-colors hover:text-gray-600 hover:border-gray-600"
                onClick={() => setIsExpanded(true)}
            >
                Read more
            </button>
        )}

        <style>{`
            @media (min-width: 768px) {
                div[style*="top: 15vh"] {
                    top: 25vh !important;
                }
                div[style*="height: 45vh"] {
                    height: 50vh !important;
                }
            }
        `}</style>
    </div>
  );
};

const AboutSection = () => {
  const cards = [
    {
      id: 1,
      title: "OUR PHILOSOPHY",
      description: (
        <>
          Potentials should be unlocked and all dreams realized regardless of the shape the future takes. Change is inevitable, from the stone age to the internet era and now the AI revolution. <TypewriterText />
        </>
      ),
      bg: "#111111",
      textColor: "#FFFFFF",
      imageBg: "#1a1a1a",
      image: PhilosophyImg,
      top: 40,
      subText: "We take the shape of the future, meeting it as it arrives not as predicted. We're building an ecosystem that cuts across learning, earning, and dreaming",
      subTextClassName: "text-xl sm:text-2xl md:text-3xl normal-case font-medium",
      subTextFont: '"Rajdhani", sans-serif',
      hideButton: true
    },
    {
      id: 2,
      title: "LEARN",
      description: "Education is the foundation that unlocks everything else. We build tools that meet learners where they are—adapting to how they study, what they need, and where they're headed.",
      bg: "#111111",
      textColor: "#FFFFFF",
      imageBg: "#1a1a1a",
      image: LearnImg,
      top: 80,
      subText: (
        <>
          With our first product <a href="http://mvp.autoread.net" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600 transition-colors">AutoPrep</a>, get AI partners who help you prepare for exams, interviews, presentations—whatever matters most through conversation and practice.
        </>
      ),
      subTextClassName: "text-xl sm:text-2xl md:text-3xl normal-case font-medium",
      subTextFont: '"Rajdhani", sans-serif'
    },
    {
      id: 3,
      title: "EARN",
      description: "Knowledge without opportunity is potential left on the table. We build tools that help people and businesses turn what they know into what they earn—reducing friction, increasing efficiency, and creating pathways from learning to livelihood.",
      bg: "#111111",
      textColor: "#FFFFFF",
      imageBg: "#1a1a1a",
      image: EarnImg,
      top: 120,
      subText: "Growth should be a reflection of effort.",
      subTextClassName: "text-xl sm:text-2xl md:text-3xl normal-case font-medium",
      subTextFont: '"Rajdhani", sans-serif',
      hideButton: true
    },
    {
      id: 4,
      title: "DREAM",
      description: "Some problems require patience. Dream is our long-term bet on innovations that don't exist yet—moonshots seeded by what we build today. We don't know exactly what the future holds, but we intend to help shape it. This is where we invest in what's possible when potential has no ceiling.",
      bg: "#111111",
      textColor: "#FFFFFF",
      imageBg: "#1a1a1a",
      image: DreamImg,
      top: 160,
      subText: "Redefine what's possible.",
      subTextClassName: "text-xl sm:text-2xl md:text-3xl normal-case font-medium",
      subTextFont: '"Rajdhani", sans-serif',
      hideButton: true
    }
  ];

  return (
    <section 
      id="about" 
      className="relative overflow-visible bg-white pb-24"
      style={{ 
        fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif' 
      }}
    >
      {/* Header */}
      <div className="pt-20 px-5 pb-10 text-center bg-white relative z-10">
        <h1 className="text-black font-extrabold tracking-[8px] uppercase m-0" style={{ fontSize: "clamp(32px, 5vw, 56px)" }}>
          ABOUT ABLE
        </h1>
      </div>

      {/* Sticky Cards Container */}
      <div className="relative overflow-visible min-h-[300vh] pb-[50vh]">
        {cards.map((card, index) => (
          <React.Fragment key={card.id}>
            <div
              className="sticky mx-auto w-[90%] max-w-[1200px] rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[42vh] md:min-h-[600px] relative"
              style={{
                top: "100px", // Fixed top for all cards so they cover each other completely
                zIndex: 50 + index, // High Z-index to cover text
                backgroundColor: card.bg,
                boxShadow: "0 20px 50px rgba(0,0,0,0.4)"
              }}
            >
              {/* Text Side */}
              <div className="w-full md:w-1/2 p-6 md:p-16 flex flex-col justify-center items-start">
                <h2 
                  className="font-extrabold m-0 mb-6 tracking-widest"
                  style={{ 
                    fontSize: "clamp(20px, 4vw, 64px)",
                    color: card.textColor,
                    lineHeight: 1.1
                  }}
                >
                  {card.title}
                </h2>
                <p 
                  className="mb-10 max-w-lg leading-relaxed opacity-90"
                  style={{ 
                    fontSize: "clamp(14px, 1.5vw, 20px)",
                    color: card.textColor 
                  }}
                >
                  {card.description}
                </p>
                {!(card as any).hideButton && (
                <button 
                  className="px-10 py-4 text-base font-semibold rounded-full transition-all duration-300 hover:scale-105"
                  style={{
                    border: `2px solid ${card.textColor}`,
                    background: "transparent",
                    color: card.textColor,
                    cursor: "pointer"
                  }}
                >
                  Learn More
                </button>
                )}
              </div>

              {/* Image Side */}
              <div 
                className="w-full h-[30vh] min-h-[200px] md:h-auto md:w-1/2 relative overflow-hidden" 
                style={{ backgroundColor: card.imageBg }}
              >
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="absolute inset-0 w-full h-full object-contain transition-transform duration-700 hover:scale-105"
                  style={{ transform: 'scale(0.9)' }}
                />
              </div>
            </div>
            
            {/* Sub Text in the gap */}
            <StickySubText card={card} />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
