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
    <div className="container my-14 w-full text-center">
      <div className="flex flex-col items-end gap-2">
        <StyledHeader title="Our Strength" />
        <StyledHeader
          main
          title={
            <span>
              Services To Solve All Kind
              <br /> Of Business Problem
            </span>
          }
        />
      </div>
      <div className="flex gap-6">
        <Section1 />
        <Section2 />
        <Section3 />
      </div>
    </div>
  );
}

export default Services;
