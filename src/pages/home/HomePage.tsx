import HomePageSectionOne from "../../sections/home/HomePageSectionOne";
import HomePageSectionTwo from "../../sections/home/HomePageSectionTwo";
import HomePageSectionThree from "../../sections/home/HomePageSectionThree";


export default function HomePage() {
  return (
    <div className="w-screen flex flex-col bg-black">
      <HomePageSectionOne />
      <HomePageSectionTwo />
      <HomePageSectionThree />
    </div>
  )
}
