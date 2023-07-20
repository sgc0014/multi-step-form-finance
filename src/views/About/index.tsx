import About from "./About";
import Certificate from "./Certificate";
import Message from "./Message";
import InfoSection from "./Info";

function index() {
  return (
    <div>
      <div className="xs container flex w-full  flex-col   gap-16 align-middle">
        <About />
        <Message />
        <Certificate />
        <InfoSection />
      </div>
    </div>
  );
}

export default index;
