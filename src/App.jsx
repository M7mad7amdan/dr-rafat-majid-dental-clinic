import { Routes, Route, Link } from "react-router-dom";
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
import {
  Treatments,
  TreatmentDetail,
  ScrollToTop,
} from "./component/TreatmentPages";

function Home() {
  return (
    <>
      <Hero />
      <DoctorProfile />
      <Specialists />
      <Technology />
      <Services />
      <Results />
      <Testimonials />
      <Contact />
    </>
  );
}

function NotFound() {
  return (
    <section
      dir="rtl"
      className="min-h-[60vh] bg-[#FAF8F3] p-12 text-[#0E2B49]"
    >
      <h1 className="text-3xl font-bold">
        الصفحة غير موجودة
      </h1>
      <Link to="/" className="mt-5 inline-block underline">
        العودة للرئيسية
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/treatments/:id" element={<TreatmentDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}