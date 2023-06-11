import About from "./About";
import DetailedAbout from "./DetailedAbout";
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
    </div>
  );
}

export default index;
