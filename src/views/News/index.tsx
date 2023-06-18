import NewsCard from "./NewsCard";

function index() {
  return (
    <div>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="flex flex-col gap-10">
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
