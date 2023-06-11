import About from "./About";
import DetailedAbout from "./DetailedAbout";
import Hero from "./Hero";
import Products from "./Products";
import Projects from "./Projects";
import Services from "./Services";
import Testimonials from "./Testimonials";

function index() {
  return (
    <div>
      <Hero />
      <About />
      <DetailedAbout />
      <Services />
      <Products />
      <Projects />
      <Testimonials />
    </div>
  );
}

export default index;
