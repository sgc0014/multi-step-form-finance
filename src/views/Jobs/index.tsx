import NewsCard from "./NewsCard";

function index() {
  return (
    <div>
      <h1 className="mt-16 mb-20 text-center text-[40px] text-black">
        Latest Jobs
      </h1>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="grid grid-cols-3  gap-10">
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
