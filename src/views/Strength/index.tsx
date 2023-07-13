import { Card, CardContent, CardHeader } from "@/components/ui/card";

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
        <div className="grid  grid-rows-3 gap-10 mx-auto">
          <CustomCard />
          <CustomCard reverse />
          <CustomCard />
          <CustomCard reverse />
        </div>
      </div>
    </div>
  );
}

export const CustomCard = ({ reverse = false }) => {
  return (
    <div
      className={`flex h-[617px] items-center ${
        reverse ? "flex-row-reverse" : "flex-row"
      }`}
      style={{
        paddingLeft: reverse ? "11%" : "11%",
      }}
    >
      <img className="rounded-sm" src={"/assets/images/landing/str1.png"} alt="img" />
      <div
        className="h-[50%] w-[572px]"
        style={{
          transform: reverse ? "translateX(27%)" : "translateX(-27%)",
        }}
      >
        <Card>
          <CardHeader>Lorem ipsum</CardHeader>
          <CardContent>
            Lorem ipsum dolor sit amet consectetur. Quam imperdiet elit dolor
            orci cursus ipsum volutpat. Eros quam tristique in nec duis placerat
            tellus. Viverra etiam in felis ut non. Accumsan elit tortor cursus
            tempus consectetur sit tempus nisl odio. Mauris amet vel diam
            hendrerit lectus. Pulvinar etiam facilisi sed eu amet vel urna in.
            Lorem justo porttitor tempus ac volutpat proin. Nulla non nec velit
            tellus eget quam risus tempor duis.
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default index;
