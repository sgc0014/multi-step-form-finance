import { Card, CardContent, CardHeader } from "@/components/ui/card";

function index() {
  return (
    <div>
      <h1 className="mb-4 mt-32 text-center text-[48px] font-bold text-black">
        Our Strength
      </h1>
      <p className="mb-20  text-center text-base leading-8 text-grey">
        We harness the power of expertise to provide unparalleled solutions that
        drive success. With a team of highly skilled professionals, we deliver
        tailored services that meet the unique needs of our clients, ensuring
        their goals are achieved with utmost precision and efficiency.
      </p>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="mx-auto  grid grid-rows-3 gap-10">
          <CustomCard
            title={"Industry Experience"}
            content={
              "With over 15 years of industry experience, we have gained invaluable insights into effective strategies and best practices, enabling us to distinguish what works from what doesn't."
            }
          />
          <CustomCard
            reverse
            title={"Exceptional Service"}
            content={
              "The top-notch services we provide have established us as a dependable source of support for our extensive network of trusted partners and job seekers."
            }
          />
          <CustomCard
            title={"A team of Experts"}
            content={
              "Our team comprises proficient personnel who have undergone rigorous training, ensuring a workforce that is skilled, experienced, and knowledgeable."
            }
          />
          <CustomCard
            reverse
            title={"Trustworthy and Ethical"}
            content={
              "We strictly adhere to RBA (Responsible Business Alliance) and IRES (International Recruitment and Employment Services) compliance, ensuring an ethical working environment and conducting business operations with integrity."
            }
          />
          <CustomCard
            title={"Reliable Partner"}
            content={
              "We embody qualities of speed, reliability, and honesty. We hold our commitments in high regard, honoring our contracts and diligently working to fulfill our clients' exact requirements."
            }
          />
        </div>
      </div>
    </div>
  );
}

export const CustomCard = ({ reverse = false, title="", content="" }) => {
  return (
    <div
      className={`flex h-[617px] items-center ${
        reverse ? "flex-row-reverse" : "flex-row"
      }`}
      style={{
        paddingLeft: reverse ? "11%" : "11%",
      }}
    >
      <img
        className="rounded-sm"
        src={"/assets/images/landing/str1.png"}
        alt="img"
      />
      <div
        className="h-[50%] w-[572px]"
        style={{
          transform: reverse ? "translateX(27%)" : "translateX(-27%)",
        }}
      >
        <Card>
          <CardHeader>{title}</CardHeader>
          <CardContent>{content}</CardContent>
        </Card>
      </div>
    </div>
  );
};

export default index;
