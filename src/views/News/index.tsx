/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import NewsCard from "./NewsCard";

function index({ data }: any) {
  return (
    <div>
      <h1 className="mb-4 pt-32 text-center text-[30px] font-bold text-black md:text-[48px]">
        News & Updates
      </h1>
      <p className="mx-auto mb-20 mt-20 max-w-3xl  text-center text-base leading-8 text-grey">
        Stay informed and up-to-date with the latest news and updates from our
        company. We regularly share valuable insights, industry trends, and
        exciting developments that impact our clients and partners.
      </p>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="grid grid-cols-3  gap-10">
          {data &&
            data?.map((item: any) => <NewsCard key={item?.id} item={item} />)}
        </div>
      </div>
    </div>
  );
}

export default index;
