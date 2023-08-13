import NewsCard from "./NewsCard";

function index() {
  return (
    <div>
      <h1 className="mb-20 pt-16 text-center  text-[30px] md:text-[40px] text-black">
        Available Jobs
      </h1>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="grid w-full gap-10 sm:grid-cols-2  sm:justify-between md:grid-cols-3">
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
