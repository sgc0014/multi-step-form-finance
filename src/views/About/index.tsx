import About from "./About";
import Message from "./Message";

function index() {
  return (
    <div>
      <div className="xs container flex  w-full flex-col-reverse  gap-16 align-middle md:h-[500px]  md:flex-row">
        <About />
        <Message />
      </div>
    </div>
  );
}

export default index;
