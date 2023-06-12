import Section1 from "./Section1";
import Section2 from "./Section2";

function Info() {
  const data = [
    {
      name: "Satisfied Clients",
      img: "/assets/images/landing/info/users.svg",
      value: "8000",
    },
    {
      name: "Global Network",
      img: "/assets/images/landing/info/world.svg",
      value: "90",
    },
    {
      name: "Team Members",
      img: "/assets/images/landing/info/network.svg",
      value: "65",
    },
    {
      name: "Awards Winner",
      img: "/assets/images/landing/info/diamond.svg",
      value: "45",
    },
  ];
  return (
    <div className="my:6 md:my-12">
      <div className="xs container flex w-full flex-col  gap-16 align-middle lg:h-[500px]  md:flex-row">
        <div className="hidden w-full gap-5 md:flex ">
          <Section1 images={["/assets/images/landing/img1.png"]} />
          <Section2
            images={[
              "/assets/images/landing/img2.png",
              "/assets/images/landing/img3.png",
            ]}
          />
        </div>

        <div className="w-full  items-center pt-20">
          <div>
            <h1 className="mb-6 text-4xl font-medium text-black">
              Satisfied Customer
            </h1>
            <p className=" mb-4 mt-9 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse consequat tempor turpis, quis egestas ligula efficitur
              et. Donec at diam at nisl consectetur.
            </p>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-10 md:justify-normal">
              {data &&
                data.map((el, i) => (
                  <InfoBox
                    key={i}
                    icon={el?.img}
                    name={el?.name}
                    value={el?.value}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const InfoBox = ({
  icon,
  value,
  name,
}: {
  icon: string;
  value: string;
  name: string;
}) => {
  return (
    <div className="w-[120px] text-center">
      <div className="flex h-[118px]  flex-col items-center justify-center gap-2 bg-[#EBEEF0]">
        <img src={icon} alt="icon" />
        <h5 className="text-3xl font-bold text-accent">
          {value ?? ""}
          <sup>+</sup>
        </h5>
      </div>
      <h4 className="mt-4  w-[90%] font-['Roboto'] text-base  font-bold text-accent">
        {name}
      </h4>
    </div>
  );
};

export default Info;
