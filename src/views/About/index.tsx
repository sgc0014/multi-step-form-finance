import About from "./About";
import Certificate from "./Certificate";
import Message from "./Message";

function index() {
  return (
    <div>
      <div className="xs container flex w-full  flex-col   gap-16 align-middle">
        <About />
        <Message />
        <Certificate />
        {/* <InfoSection /> */}
      </div>
    </div>
  );
}

export default index;
