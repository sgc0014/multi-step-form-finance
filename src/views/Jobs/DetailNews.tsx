import DetailCard from "./DetailCard";
import NewsCard from "./NewsCard";

function index() {
  return (
    <div>
      <h1 className="mb-20 mt-16 text-center text-[40px] text-black">
        Latest Jobs
      </h1>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <DetailCard />
      </div>
    </div>
  );
}

export default index;
