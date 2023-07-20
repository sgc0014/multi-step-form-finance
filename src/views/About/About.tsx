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
    <div className="container my-14 flex w-full text-center">
      <div className="flex flex-col items-start text-left md:w-1/2  ">
        <StyledHeader main title={"Who Are We?"} />
        <p className="mb-8 text-xl font-medium leading-8 text-grey">
          Lorem ipsum dolor sit amet consectetur. Nisl fermentum nibh duis
          habitasse in ut eu. Diam sapien purus viverra mattis mauris.
        </p>
        <p className="mb-8 text-xl font-medium leading-8 text-grey">
          Cum sociis natoque penatibus et magnis dis parturient montes, nascetur
          ridiculus mus. Cras justo odio, dapibus ac facilisis in,
        </p>
        <div className="grid grid-cols-2 grid-rows-2 gap-6 ">
          <QuickService
            img={"/assets/images/check1.svg"}
            title={"Lorem ipsum"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
          <QuickService
            img={"/assets/images/check1.svg"}
            title={"Lorem ipsum"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
          <QuickService
            img={"/assets/images/check1.svg"}
            title={"Lorem ipsum"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
          <QuickService
            img={"/assets/images/check1.svg"}
            title={"Lorem ipsum"}
            content={"Nulla vitae elit libero pharetra augue dapibus."}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-5 md:w-1/2 ">
        <div className="">
          <img
            src="/assets/images/landing/services/1.png"
            className="h-[205px] w-[197px] rounded-[8px] object-cover"
            style={{ transform: "translateX(53px)" }}
          />
          <img
            src="/assets/images/landing/services/2.png"
            className="mt-[8px] h-[195px] w-[302px] rounded-[8px] object-cover"
          />
        </div>

        <div className="">
          <img
            src="/assets/images/landing/services/4.png"
            className="mt-[8px] h-[195px] w-[302px] rounded-[8px] object-cover"
            style={{ transform: "translateX(-78px)" }}
          />
          <img
            src="/assets/images/landing/services/3.png"
            className="mt-[8px] h-[195px] w-[193px] rounded-[8px] object-cover"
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
