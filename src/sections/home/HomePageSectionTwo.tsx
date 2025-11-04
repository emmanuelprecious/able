import BackgroundImagePath from '../../assets/images/home-bg.png';
import { Icon, Icons } from '../../Icons';

const HomePageSectionTwo = () => {
    return (
        // Full-screen black background container
        <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">

            {/* Logo container — this is the hover trigger */}
            <div className="absolute z-5 w-[916.64px] h-[799.61px]">
                {/* Default logo (visible before hover) */}
                <div className="absolute inset-0 opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                    <div className="fixed">
                        {/* <Icon
                            name={Icons.AbleALogo}
                            fill="none"
                            strokeWidth={1}
                            width={916.64}
                            height={799.61}
                        /> */}
                    </div>
                </div>
            </div>

            {/* Background image (placed after peer so it reacts correctly) */}
            <img
                src={BackgroundImagePath}
                alt="background"
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 z-0"
            />

            {/* Gradient overlay for subtle contrast */}
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/20 to-black pointer-events-none z-0" />

            {/* Vertical Text */}
            {/* <div className="absolute -right-84 top-1/2 transform -translate-y-1/2 writing-mode-vertical-rl text-[10px] font-lato-regular tracking-[27px] lg:tracking-[30px] uppercase text-white rotate-270">
                from the dawn of time
            </div> */}

            {/* Main content */}
            <div className='flex h-screen w-screen items-center justify-center  z-9 '>
                {/* <div className='grow flex flex-col'> */}
                    <div className='relative left-0'>
                        <p className='p-0 m-0 font-[ArialRoundedMTBold] leading-[1.1] text-[120px] max-w-[646px] text-white uppercase'>Redefine the way
                        </p>
                        <p className='flex items-center gap-8 p-0 m-0 font-[ArialRoundedMTBold] leading-[1.1] text-[120px] max-w-[646px] text-white uppercase'>you<span className='py-2 px-6.5text-black capitalize tracking-[12.4px] text-[62px]'>
                        <div className="xl:w-[95px] xl:h-[95px]">
                            <Icon
                                name={Icons.Person}
                                fill="#fff"
                                strokeWidth={1}
                                width={'100%'}
                                height={'100%'}
                            />
                        </div>
                        
                        </span>
                    </p>
                    </div>
                {/* </div> */}
            </div>
        </div>
    );
};

export default HomePageSectionTwo;