import About from "./About";
import Blogs from "./Blogs";
import DetailedAbout from "./DetailedAbout";
import Enquiry from "./Enquiry";
import Hero from "./Hero";
import Info from "./Info";
import Products from "./Products";
import Projects from "./Projects";
import Services from "./Services";
import Testimonials from "./Testimonials";

function index() {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <DetailedAbout />
      <Info />
      <Testimonials />
      <Enquiry />
      <Blogs />
    </div>
  );
}

export default index;
