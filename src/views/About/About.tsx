import StyledHeader from "@/components/StyledHeader";

function Services() {
  const list = [
    {
      title: "Lorem ipsum dolor sit siput",
      content:
        "Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa ",
    },
    {
      title: "Lorem ipsum dolor sit siput",
      content:
        "Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa ",
    },
    {
      title: "Lorem ipsum dolor sit siput",
      content:
        "Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa ",
    },
  ];
  return (
    <div className="container  my-14">
      <img src="/assets/images/about/alm.svg" />

      <div className=" mt-2 flex w-full flex-col text-center md:flex-row">
        <div className="flex flex-col items-start text-left md:w-1/2  ">
          <StyledHeader main title={"Who Are We?"} />
          <div className="block md:hidden md:w-1/2 ">
            <div className="flex mb-9">
              <img
                src="/assets/images/about/2.png"
                className="relative z-[1] h-[147px] w-[100%] translate-x-[2%] translate-y-[35%] rounded-[8px] object-cover"
              />
              <img
                src="/assets/images/about/1.png"
                className=" relative z-0 h-[184px] w-[100%] translate-x-[-5%] translate-y-[-2%] rounded-[8px] object-cover"
              />
            </div>
          </div>
          <p className="mb-8 md:text-xl font-medium leading-8 text-grey">
            SAAN Nepal is an officially authorized and licensed recruitment
            agency in Nepal, licensed by the Government of Nepal. Our company
            specializes in providing exceptional recruitment services for all
            levels of positions, from entry-level to top-level roles.
          </p>
          <p className="mb-8 md:text-xl font-medium leading-8 text-grey">
            We excel in sourcing competent human resources from Nepal and
            connecting them with international job markets. Our commitment lies
            in delivering outstanding recruitment solutions that cater to the
            needs of both job seekers and employers.
          </p>
          <div className="grid gap-3 md:grid-cols-2 md:grid-rows-2 md:gap-6 ">
            <QuickService
              img={"/assets/images/check1.svg"}
              title={"Lorem ipsum"}
              content={"15+ years of success and trust"}
            />
            <QuickService
              img={"/assets/images/check1.svg"}
              title={"Lorem ipsum"}
              content={"Computerized Recruitment Management System"}
            />
            <QuickService
              img={"/assets/images/check1.svg"}
              title={"Lorem ipsum"}
              content={"300+ satisfied clients across the globe"}
            />
            <QuickService
              img={"/assets/images/check1.svg"}
              title={"Lorem ipsum"}
              content={
                "Excel in connecting employers with top talent in the industry"
              }
            />
          </div>
        </div>
        <div className="hidden md:block md:w-1/2 ">
          <div className="flex">
            <img
              src="/assets/images/about/2.png"
              className="relative z-10 h-[333px] w-[53%] translate-x-[16%] translate-y-[55%] rounded-[8px] object-cover"
            />
            <img
              src="/assets/images/about/1.png"
              className=" relative z-0 h-[427px] w-[67%] translate-x-[-25%] translate-y-[4%] rounded-[8px] object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export const QuickService = ({
  img,
  title,
  content,
}: {
  img: string;
  title: string;
  content: string;
}) => {
  return (
    <div className="flex items-center gap-6">
      <div>
        <div className="flex h-[20px] w-[20px] items-center justify-center rounded-[50%] bg-[#E0E9FA]">
          <img src={img} alt="" />
        </div>
      </div>
      <div className="">
        <p className="font-medium text-[#60697B]">{content}</p>
      </div>
    </div>
  );
};

export default Services;
