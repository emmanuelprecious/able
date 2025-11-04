import BackgroundImagePath from '../../assets/images/home-bg.png';
import { Icon, Icons } from '../../Icons';

const HomePageSectionOne = () => {

    return (

        // Full-screen black background container
        <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">

            {/* Logo container — this is the hover trigger */}
            <div className="relative z-5 w-[916.64px] h-[799.61px] cursor-pointer group peer">

                {/* Default logo (visible before hover) */}
                <div className="absolute inset-0 opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                    <div className="fixed xl:w-[916.64px] xl:h-[799.61px]">
                        <Icon name={Icons.AbleALogo} fill="none" strokeWidth={1} width={"100%"} height={"100%"} />
                    </div>
                </div>

                {/* Hover logo (visible on hover) */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="fixed xl:w-[916.64px] xl:h-[799.61px]">
                        {/* <Icon name={Icons.AbleALogo} fill="#A7A6A609" stroke="#A7A6A609" strokeWidth={1} width={"100%"} height={"100%"} /> */}
                    </div>
                </div>
            </div>

            {/* Background image (placed after peer so it reacts correctly) */}
            <img src={BackgroundImagePath} alt="background" className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 peer-hover:opacity-100 z-0" />

            {/* Gradient overlay for subtle contrast */}
            <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/40 to-black pointer-events-none z-0" />
            {/* <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#191B1D20] to-[#191B1D] pointer-events-none z-0" /> */}
            {/* <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/20 to-black pointer-events-none z-0" /> */}

            {/* Vertical Text */}
            <div className="absolute -right-84 top-1/2 transform -translate-y-1/2 writing-mode-vertical-rl text-[10px] font-[LatoRegular] tracking-[27px] lg:tracking-[30px] uppercase text-white rotate-270">
                from the dawn of time
            </div>

            <div className='absolute left-[70px] bottom-[123px] z-9'>
                <p className='p-0 m-0 font-[ArialRoundedMTBold] leading-[1.1] text-[120px] max-w-[646px] text-white uppercase'>Redefine the way
                </p>
                <p className='flex items-center gap-8 p-0 m-0 font-[ArialRoundedMTBold] leading-[1.1] text-[120px] max-w-[646px] text-white uppercase'>you<span className='py-2 px-6.5 bg-white text-black capitalize tracking-[12.4px] text-[62px]'>Learn</span>
                </p>
            </div>

            <div className='absolute right-[241px] bottom-[195px] z-9'>
                <div className='flex flex-col items-start gap-4'>
                    <div className="flex gap-[82px] justify-between font-mono">
                        <p className='p-0 m-0 text-[17px] leading-[1.1] text-white max-w-[280px] text-left'> WWW.</p>
                        <p className='p-0 m-0 text-[17px] leading-[1.1] text-white max-w-[280px] text-left'> 2025 </p>
                    </div>
                    <p className='p-0 m-0 text-[17px] leading-[1.1] text-white max-w-[280px] text-left'> Able embodies adaptability and innovation, carrying humanity's legacy of resilience into the future. We build solutions that empower people today while boldly dreaming of tomorrow. </p>
                </div>
            </div>
        </div>
    );
};

export default HomePageSectionOne;