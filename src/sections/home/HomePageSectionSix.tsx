import { useState } from 'react';

const TeamSection = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup logic here
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <section 
      id="join-community"
      className="relative w-full bg-white text-black py-32 overflow-hidden flex flex-col items-center justify-center"
      style={{ 
        fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif' 
      }}
    >
        {/* Main Heading */}
        <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center uppercase tracking-widest px-4">
            JOIN THE ABLE COMMUNITY
        </h2>

        {/* Description */}
        <p className="max-w-2xl text-gray-600 text-center text-lg md:text-xl leading-relaxed mb-16 px-4">
            The Able Community is a growing network of dreamers, learners, and builders — people who believe technology should empower everyone.
        </p>

        {/* Build With Us */}
        <div className="mb-16">
            <a href="#" className="text-2xl md:text-3xl font-bold underline decoration-2 underline-offset-8 hover:text-gray-600 transition-colors">
                Build with us
            </a>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-20 px-4">
            <a href="https://x.com/ablehq_" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-4 group">
                <div className="w-10 h-10 flex items-center justify-center text-black group-hover:text-gray-600 transition-all">
                   {/* X (Twitter) Icon */}
                   <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                   </svg>
                </div>
                <span className="text-xs tracking-widest opacity-50 group-hover:opacity-100 font-bold">TWITTER</span>
            </a>

            <a href="https://www.instagram.com/ablehq_/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-4 group">
                <div className="w-10 h-10 flex items-center justify-center text-black group-hover:text-gray-600 transition-all">
                   {/* Instagram Icon */}
                   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                   </svg>
                </div>
                <span className="text-xs tracking-widest opacity-50 group-hover:opacity-100 font-bold">INSTAGRAM</span>
            </a>

            <a href="https://www.linkedin.com/company/ablehqorg" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-4 group">
                <div className="w-10 h-10 flex items-center justify-center text-black group-hover:text-gray-600 transition-all">
                   {/* LinkedIn Icon - Just 'in' symbol shape */}
                   <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                   </svg>
                </div>
                <span className="text-xs tracking-widest opacity-50 group-hover:opacity-100 font-bold">LINKEDIN</span>
            </a>
        </div>

        {/* Newsletter Signup */}
        <div className="w-full max-w-md px-4">
            <div className="mb-4 text-center text-sm tracking-[0.2em] text-gray-500 uppercase">
                Sign up to our community
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input 
                    type="email" 
                    placeholder="Enter your email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/5 border border-black/10 rounded-lg px-6 py-4 text-black placeholder-gray-500 focus:outline-none focus:border-black/30 transition-colors text-center"
                    required
                />
                <button 
                    type="submit" 
                    className="w-full bg-black text-white font-bold py-4 rounded-lg hover:bg-gray-800 transition-colors uppercase tracking-widest text-sm"
                >
                    Join Now
                </button>
            </form>
        </div>

    </section>
  );
};

export default TeamSection;
