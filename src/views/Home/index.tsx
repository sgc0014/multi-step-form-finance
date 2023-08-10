import About from "./About";
import Blogs from "./Blogs";
import Career from "./Career";
import DetailedAbout from "./DetailedAbout";
import Enquiry from "./Enquiry";
import Hero from "./Hero";
import Info from "./Info";
import Products from "./Products";
import Projects from "./Projects";
import Services from "../../components/Services";
import Testimonials from "@/components/Testimonials";
import Clients from "@/components/Clients";

function index() {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      {/* <DetailedAbout /> */}
      {/* <Info /> */}
      <div className="container">
        <Clients />
      </div>
      <Career />
      <Testimonials />
      <Enquiry />
    </div>
  );
}

export default index;
