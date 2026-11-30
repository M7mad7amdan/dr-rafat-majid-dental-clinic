import NavBar from "./component/NavBar";
import Hero from "./component/HeroSection";
import DoctorProfile from "./component/DoctorProfile";
import Specialists from "./component/Specialists";
import Technology from "./component/Technology";
import Services from "./component/Services";
import Results from "./component/Results";
import Testimonials from "./component/Testimonials";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

export default function App() {
  return (
    <>
      <NavBar />

      <main className="pt-[76px] sm:pt-[88px]">
        <Hero />
        <DoctorProfile />
        <Specialists />
        <Technology />
        <Services />
        <Results />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}