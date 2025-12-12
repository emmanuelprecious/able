import AlphaIcon from '../assets/alpha-icon-symbol-isolated-on-white-background-vector/alpha-icon-symbol-isolated-on-white-background-vector.png';
import FooterText from '../assets/Group 13799/Group 13799.png';

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#050505] text-white pt-24 pb-0 overflow-hidden font-['Arial']">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Left Column: Logo & Bottom Info */}
            <div className="lg:col-span-3 flex flex-col justify-between h-full min-h-[300px]">
                {/* Logo */}
                <div className="w-10 h-10">
                    <img src={AlphaIcon} alt="Alpha" className="w-full h-full object-contain invert" />
                </div>

                {/* Bottom Left Info (Copyright & Socials) */}
                <div className="mt-auto space-y-6">
                    <p className="text-base text-gray-500">
                        © 2025 Able HQ.
                    </p>
                    <div className="flex gap-4 text-gray-400 relative z-50">
                         <a href="https://www.linkedin.com/company/ablehqorg" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                         </a>
                         <a href="https://x.com/ablehq_" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                         </a>
                         <a href="https://www.instagram.com/ablehq_/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                         </a>
                    </div>
                </div>
            </div>

            {/* Right Columns: Links */}
            <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-8">
                {/* Column 1: Products */}
                <div>
                    <h3 className="text-base font-bold text-white mb-6">Products</h3>
                    <ul className="space-y-4 text-base text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">AutoPrep</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Learn</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Earn</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Dream</a></li>
                    </ul>
                </div>

                {/* Column 2: Solutions */}
                <div>
                    <h3 className="text-base font-bold text-white mb-6">Solutions</h3>
                    <ul className="space-y-4 text-base text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">Education</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">E-Commerce</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Financial Services</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Startups</a></li>
                    </ul>
                </div>

                {/* Column 3: Company */}
                <div>
                    <h3 className="text-base font-bold text-white mb-6">Company</h3>
                    <ul className="space-y-4 text-base text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Research</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">News</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                    </ul>
                </div>

                {/* Column 4: Legal */}
                <div>
                    <h3 className="text-base font-bold text-white mb-6">Legal</h3>
                    <ul className="space-y-4 text-base text-gray-400">
                        <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Usage Policy</a></li>
                    </ul>
                </div>
            </div>
        </div>
      </div>

      {/* Giant 'able' text/image at bottom - Cut in half */}
      <div className="w-full overflow-hidden flex justify-center pointer-events-none select-none translate-y-[50%]">
         <img 
            src={FooterText} 
            alt="able" 
            className="w-[90%] max-w-[1780px] h-auto object-contain invert opacity-80"
         />
      </div>
    </footer>
  );
};

export default Footer;
