import { Icon, Icons } from "../../Icons";
import Image1 from '../../assets/images/story-section/story-img-1.png';
import Image2 from '../../assets/images/story-section/story-image-2.png';
// import Image3 from '/assets/images/story-section/story-img-3.png';

const imagesArray = [
    {
        id: 1,
        image: Image1,
        displayText: 'Born from a Vision.',
    },
    {
        id: 2,
        image: Image2,
        displayText: 'Built for a Generation.',
    },
    {
        id: 3,
        image: 'Image3',
        displayText: 'Able was founded on a simple idea — that Africa’s greatest potential lies not in its resources, but in its people. For millions of young Africans, education feels outdated, opportunities are limited, and innovation feels distant. We’re changing that',
    },
];

const HomePageSectionThree = () => {
    return (
        <div className=" text-white relative w-full  bg-[#191A1C]! overflow-hidden pt-[159px] pl-[177px] flex justify-between ">


            {/* first section */}

            <div className="relative flex flex-col gap-5 ">
                <p className="uppercase text-white leading-[0.03px] text-[25px] font-[LatoRegular] ">Our Story

                </p>

                <div>
                    <p className="  font-[ArialRoundedMTBold] text-[60px] tracking-[0.06px] font-bold flex flex-col ">
                        <span className="whitespace-nowrap">
                            Born from a Vision.
                        </span>
                        <span>
                            Built for a
                        </span>
                        <span>Generation.</span>
                    </p>

                    <p className="flex flex-col gap-3 text-[20px] leading-[24px] tracking-[0.02px] w-[356px] mt-[50px] ">
                        <span>Able was founded on a simple idea — that Africa’s greatest potential lies not in its resources, but in its people. </span>
                        <span>                    For millions of young Africans, education feels outdated, opportunities are limited, and innovation feels distant. We’re changing that
                        </span>
                    </p>

                </div>

                <div className="absolute bottom-0 left-0 ">
                    <Icon
                        name={Icons.ArrowDown}
                        fill="#fff"
                        strokeWidth={1}
                        width={'100%'}
                        height={'100%'}
                    />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-5">
            {imagesArray.map((image) => (
    <img
        key={image.id} 
        src={image.image}
        className="w-[314px] h-[901px] bg-cover bg-center bg-no-repeat opacity-100 object-cover"
        style={{
            backgroundImage: `url(${image.image})`,
            backgroundColor: '#191A1C',
            // mixBlendMode: 'difference'
        }}
    >
        {/* Optional: overlay content */}
    </img>
))}
            </div>

        </div>
    );
};

export default HomePageSectionThree;