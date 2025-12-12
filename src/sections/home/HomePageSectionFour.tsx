import ProductImage from '../../assets/Group 13794/Group 13794.png';

const OurStorySection = () => {
  return (
    <section 
      className="relative w-full bg-[#111111] text-white min-h-screen flex flex-col lg:flex-row"
      style={{ 
        fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif' 
      }}
    >
      {/* Left Side - Content */}
      <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center relative border-r border-white/10">
        <span className="text-sm tracking-[0.2em] text-gray-400 mb-8 uppercase">Product I</span>
        
        <h2 
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8"
          style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #A0A0A0 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          AUTOPREP
        </h2>

        <div className="max-w-md text-gray-300 text-lg leading-relaxed space-y-6">
          <p>
            Build confidence for any challenge. Get AI partners who drill you for exams, coach you for interviews, and help you prepare for what matters most.
          </p>
        </div>

        <div className="mt-20">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform duration-500 cursor-pointer rotate-[135deg] hover:translate-y-2 hover:translate-x-0 lg:rotate-0 lg:hover:-translate-y-2 lg:hover:translate-x-2">
            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Right Side - Visuals */}
      <div className="w-full lg:w-1/2 bg-black relative flex items-center justify-center p-4 min-h-[400px] lg:min-h-full">
        <img 
          src={ProductImage}
          alt="AutoPrep Product"
          className="w-full h-full object-contain max-h-[80vh]"
        />
      </div>
    </section>
  );
};

export default OurStorySection;
