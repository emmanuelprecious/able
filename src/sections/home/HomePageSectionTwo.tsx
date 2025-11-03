import BackgroundImagePath from '../../assets/images/home-bg.png';
import RightOne from '../../assets/images/home/right_1.png';
import RightTwo from '../../assets/images/home/right_2.png';
import RightThree from '../../assets/images/home/right_3.png';
import LeftOne from '../../assets/images/home/left_1.png';
import LeftTwo from '../../assets/images/home/left_2.png';
import { Icon, Icons } from '../../Icons';

const HomePageSectionTwo = () => {
    return (
        // Full-screen black background container
        <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
            {/* Corner Text Elements - Styled as semi-transparent boxes */}
            <div className="absolute inset-0 pointer-events-none z-30">
                {/* Learn - Top Left */}
                <div className="absolute top-6 left-6 sm:top-8 sm:left-8 md:top-10 md:left-10 lg:top-12 lg:left-12 xl:top-16 xl:left-16 backdrop-blur-sm px-1 py-1 text-black font-bold text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase tracking-wider shadow-lg">
                    <span className='py-1 px-1.5 font-[ArialRegular] bg-white text-black capitalize tracking-[12.4px] text-[50px]'>Learn</span>
                </div>
                {/* Earn - Top Right */}
                <div className="absolute top-6 right-6 sm:top-8 sm:right-8 md:top-10 md:right-10 lg:top-12 lg:right-12 xl:top-80 xl:right-16 backdrop-blur-sm px-1 py-1 text-black font-bold text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase tracking-wider shadow-lg">
                    <span className='py-1 px-1.5 bg-white text-black capitalize tracking-[12.4px] text-[50px]'>Earn</span>
                </div>
                {/* Dream - Bottom Right */}
                <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 md:bottom-10 md:right-10 lg:bottom-12 lg:right-12 xl:bottom-16 xl:right-16 backdrop-blur-sm px-1 py-1 text-black font-bold text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase tracking-wider shadow-lg">
                    <span className='py-1 px-1.5 bg-white text-black capitalize tracking-[12.4px] text-[50px]'>Dream</span>
                </div>
                {/* Play (blurred) - Bottom Left */}
                <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 md:bottom-10 md:left-10 lg:bottom-12 lg:left-12 xl:bottom-16 xl:left-16 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 text-white/70 font-bold text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase tracking-wider shadow-lg blur-sm">
                    Play
                </div>
            </div>

            {/* Centered Logo container — always remains in the middle */}
            <div className="absolute inset-0 flex items-center justify-center z-0 w-full h-full">
                {/* Default logo (visible before hover) */}
                <div className="">
                    <div className="w-auto h-auto max-w-[80vw] max-h-[80vh] flex-shrink-0">
                        <Icon
                            name={Icons.AbleALogo}
                            fill="none"
                            strokeWidth={1}
                            className="w-full h-full max-w-[916px] max-h-[800px]"
                        />
                    </div>
                </div>
            </div>

            {/* Background image (placed after peer so it reacts correctly) */}
            <div className="w-full h-full absolute inset-0">
                <img
                    src={BackgroundImagePath}
                    alt="background"
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 z-0 bottom-0 sm:bottom-1.5"
                />
                {/* Right side images */}
                <img
                    src={RightThree}
                    alt="decorative element"
                    className="absolute h-32 w-32 sm:h-48 sm:w-48 md:h-[216px] md:w-[216px] -right-4 sm:-right-8 md:-right-14 object-cover transition-opacity duration-700 z-10"
                />
                <div className='absolute h-64 w-64 sm:h-80 sm:w-80 md:h-[445px] md:w-[445px] -right-20 sm:-right-28 md:-right-[133px] top-48 sm:top-64 md:top-[397px] object-cover transition-opacity duration-700 z-10'>
                    <img
                        src={RightOne}
                        alt="decorative element"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className='absolute h-48 w-48 sm:h-64 sm:w-64 md:h-[316px] md:w-[316px] right-40 sm:right-52 md:right-[230px] bottom-0 object-cover transition-opacity duration-700 z-5'>
                    <img
                        src={RightTwo}
                        alt="decorative element"
                        className="w-full h-full object-fill"
                    />
                </div>
                {/* Left side images (symmetrically placed) */}
                <img
                    src={LeftOne}
                    alt="decorative element"
                    className="absolute h-32 w-32 sm:h-48 sm:w-48 md:h-[216px] md:w-[216px] -left-4 sm:-left-8 md:-left-14 object-cover transition-opacity duration-700 z-10"
                />
                <div className='absolute h-64 w-64 sm:h-80 sm:w-80 md:h-[445px] md:w-[445px] -left-20 sm:-left-28 md:-left-[133px] top-48 sm:top-64 md:top-[397px] object-cover transition-opacity duration-700 z-10'>
                    <img
                        src={LeftTwo}
                        alt="decorative element"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className='absolute h-48 w-48 sm:h-64 sm:w-64 md:h-[316px] md:w-[316px] left-40 sm:left-52 md:left-[230px] bottom-0 object-cover transition-opacity duration-700 z-5'>
                    <img
                        src={LeftOne} // Reuse or adjust if different; assuming symmetry
                        alt="decorative element"
                        className="w-full h-full object-fill"
                    />
                </div>
            </div>

            {/* Gradient overlay for subtle contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-black pointer-events-none z-5" />

            {/* Main content */}
            <div className='flex h-full w-full items-center justify-center z-20 px-4 sm:px-8 md:px-12 lg:px-16'>
                <div className='relative max-w-[566px] max-h-[331px] mr-0 sm:mr-4 md:mr-8 lg:mr-20 text-center sm:text-left'>
                    <p className='pt-0 m-0 font-[ArialRoundedMTBold] leading-[1.1] text-6xl sm:text-7xl md:text-8xl lg:text-[105px] max-w-[646px] text-white uppercase tracking-wide'>
                        Redefine the way
                    </p>
                    <div className='flex items-center justify-center sm:justify-start gap-2 sm:gap-4 md:gap-8 p-0 m-0 font-[ArialRoundedMTBold] leading-[1.1] text-7xl sm:text-8xl md:text-9xl lg:text-[120px] max-w-[646px] text-white uppercase tracking-[2px] sm:tracking-[4px] md:tracking-[8px] lg:tracking-[12.4px]'>
                        you
                        <span className='py-1 sm:py-2 px-2 sm:px-4 md:px-6.5 text-black capitalize text-3xl sm:text-4xl md:text-5xl lg:text-[62px] bg-white rounded-md shadow-lg'>
                            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-[95px] lg:h-[95px]">
                                <Icon
                                    name={Icons.Person}
                                    fill="#000"
                                    strokeWidth={1}
                                    className="w-full h-full"
                                />
                            </div>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePageSectionTwo;