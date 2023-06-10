import About from "./About";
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
      <Services />
      <Products />
      <Projects />
      <Testimonials />
    </div>
  );
}

export default index;
