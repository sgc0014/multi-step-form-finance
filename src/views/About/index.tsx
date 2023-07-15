import About from "./About";
import Message from "./Message";

function index() {
  return (
    <div>
      <div className="xs container flex w-full  flex-col   gap-16 align-middle">
        <About />
        <Message />
      </div>
    </div>
  );
}

export default index;
