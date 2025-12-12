const QuoteSection = () => {
  return (
    <section 
      className="relative w-full bg-[#111111] text-white py-32 md:py-48 px-6 flex items-center justify-center"
      style={{ 
        fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif' 
      }}
    >
      <div className="max-w-5xl text-center">
        <p className="text-xl md:text-3xl lg:text-4xl leading-relaxed font-medium">
          Humanity's strength has always been adaptability — <br className="hidden md:block" />
          from the Stone Age's creativity to today's digital age.
        </p>
      </div>
    </section>
  );
};

export default QuoteSection;
