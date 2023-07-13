import NewsCard from "./NewsCard";

function index() {
  return (
    <div>
      <h1 className="mb-4 mt-32 text-center text-[48px] font-bold text-black">
        News & Updates
      </h1>
      <p className="mb-20  text-center text-base leading-8 text-grey">
        Lorem ipsum dolor sit amet consectetur. Et pulvinar sit a fermentum
        interdum tristique.
      </p>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="grid grid-cols-3 grid-rows-3 gap-10">
          <NewsCard />
          <NewsCard />
          <NewsCard />
          <NewsCard />
        </div>
      </div>
    </div>
  );
}

export default index;
