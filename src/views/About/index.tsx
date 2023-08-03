import About from "./About";
import Certificate from "./Certificate";
import Message from "./Message";
import InfoSection from "./Info";
import Services from "./Services";

function index() {
  return (
    <div>
      <div className="xs container flex w-full  flex-col   gap-16 align-middle">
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
