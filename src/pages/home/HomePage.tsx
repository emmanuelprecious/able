import HomePageSectionOne from "../../sections/home/HomePageSectionOne";
import HomePageSectionTwo from "../../sections/home/HomePageSectionTwo";
import QuoteSection from "../../sections/home/HomePageSectionThree";
import OurStorySection from "../../sections/home/HomePageSectionFour";
import TeamSection from "../../sections/home/HomePageSectionSix";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function HomePage() {
  return (
    <div className="w-screen flex flex-col bg-black">
      <Header />
      <HomePageSectionOne />
      <HomePageSectionTwo />
      <QuoteSection />
      <OurStorySection />
      <TeamSection />
      <Footer />
    </div>
  )
}
