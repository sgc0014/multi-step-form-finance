import About from "./About";
import Certificate from "./Certificate";
import Message from "./Message";
import InfoSection from "./Info";
import Services from "./Services";

function index() {
  return (
    <div>
      <div className=" flex w-full  flex-col  gap-5 align-middle md:gap-16">
        <About />
        <Message />
        <Certificate />
        <InfoSection />
        {/* <Services /> */}
      </div>
    </div>
  );
}

export default index;
