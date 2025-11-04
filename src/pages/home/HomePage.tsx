import HomePageSectionOne from "../../sections/home/HomePageSectionOne";
import HomePageSectionTwo from "../../sections/home/HomePageSectionTwo";


export default function HomePage() {
  return (
    <div className="w-screen flex flex-col bg-black">
      <HomePageSectionOne />
      <HomePageSectionTwo />
    </div>
  )
}
