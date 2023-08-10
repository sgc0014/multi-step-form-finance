/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import NewsCard from "./NewsCard";

function index({ data }: any) {
  const legal = data
    ? data?.filter((el: any) => el?.type === "Legal Documents")
    : [];
  const certs = data
    ? data?.filter((el: any) => el?.type === "Certificates")
    : [];
  const letter = data
    ? data?.filter((el: any) => el?.type === "Letter of Appreciations")
    : [];
  return (
    <div className="mt-32">
      {!!legal.length && (
        <div className="mb-12">
          <h2 className="mb-4  text-center text-[36px] font-bold text-black">
            Legal Documents
          </h2>
          <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
            <div className="grid md:grid-cols-3  gap-10">
              {legal &&
                legal?.map((item: any) => (
                  <NewsCard key={item?.id} item={item} />
                ))}
            </div>
          </div>
        </div>
      )}
      <div className="mb-12">
        <h2 className="mb-4  text-center text-[36px] font-bold text-black">
          Certificates
        </h2>
        <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
          <div className="grid md:grid-cols-3  gap-10">
            {certs &&
              certs?.map((item: any) => (
                <NewsCard key={item?.id} item={item} />
              ))}
          </div>
        </div>
      </div>
      <div className="mb-12">
        <h2 className="mb-4  text-center text-[36px] font-bold text-black">
          Letter of Appreciations
        </h2>
        <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
          <div className="grid md:grid-cols-3  gap-10">
            {letter &&
              letter?.map((item: any) => (
                <NewsCard key={item?.id} item={item} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default index;
