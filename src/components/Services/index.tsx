import StyledHeader from "@/components/StyledHeader";
import Section1 from "./Section1";
import Section2 from "./Section2";
import Section3 from "./Section3";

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
    <div className="container my-14 flex w-full flex-col-reverse text-center md:flex-row">
      <div className="mt-8 flex flex-col items-start text-left md:mt-0 md:w-1/2 ">
        <StyledHeader main title={"What We Do?"} />
        <p className="mb-8 text-xl font-medium leading-8 text-grey">
          SAAN Nepal has established itself as a reputable and reliable entity
          in the overseas recruitment industry, delivering a seamless and
          rewarding staffing journey for both job-seekers and employers alike.
        </p>
        <div className="grid  grid-cols-1 grid-rows-1 gap-6 md:grid-cols-2 md:grid-rows-2 ">
          <QuickService
            img={"/assets/images/landing/services/phone.svg"}
            title={"Overseas Recruitment"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
          <QuickService
            img={"/assets/images/landing/services/phone.svg"}
            title={"Consulting"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
          <QuickService
            img={"/assets/images/landing/services/phone.svg"}
            title={"Pre-Departure Training"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
          <QuickService
            img={"/assets/images/landing/services/phone.svg"}
            title={"Independent Third Party Hotline"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5 md:w-1/2 ">
        <div className="">
          <img
            src="/assets/images/landing/services/1.png"
            className="h-[40%] translate-y-[20px] rounded-[8px]  object-cover md:h-[205px] md:w-[61%] md:translate-x-[53px] md:translate-y-0"
          />
          <img
            src="/assets/images/landing/services/2.png"
            className="mt-[8px] h-[147px] translate-y-[40px] rounded-[8px] object-cover md:h-[195px] md:w-[93%] md:translate-y-0"
          />
        </div>

        <div className="">
          <img
            src="/assets/images/landing/services/4.png"
            className="mt-[8px] h-[158px]  rounded-[8px] object-cover  md:h-[195px] md:w-[93%] md:translate-x-[-78px]"
          />
          <img
            src="/assets/images/landing/services/3.png"
            className="mt-[8px] h-[187px] rounded-[8px] object-cover md:h-[195px] md:w-[60%]"
          />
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
        <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[50%] bg-[#E0E9FA]">
          <img src={img} alt="" />
        </div>
      </div>
      <div className="">
        <p className="text-lg font-bold leading-7 text-black">{title}</p>
        <p className="font-medium text-[#60697B]">{content}</p>
      </div>
    </div>
  );
};

export default Services;
