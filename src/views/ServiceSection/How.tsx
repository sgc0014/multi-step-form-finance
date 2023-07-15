import StyledHeader from "@/components/StyledHeader";
import React from "react";

function How() {
  return (
    <div className="container my-14 w-full py-24 ">
      <StyledHeader main title={"How We Do It?"} />

      <p className="mb-8 text-xl font-medium leading-8 text-grey">
        Lorem ipsum dolor sit amet consectetur. Tincidunt blandit ut dolor sit
        dictum et iaculis.
      </p>
      <div className="grid grid-cols-4">
        <Stepper
          count={"01"}
          title={"Lorem ipsum"}
          content={
            "Nulla vitae elit libero elit non porta gravida eget metus cras. Aenean eu leo quam. Pellentesque ornare."
          }
        />
        <Stepper
          count={"02"}
          title={"Lorem ipsum"}
          content={
            "Nulla vitae elit libero elit non porta gravida eget metus cras. Aenean eu leo quam. Pellentesque ornare."
          }
        />
        <Stepper
          count={"03"}
          title={"Lorem ipsum"}
          content={
            "Nulla vitae elit libero elit non porta gravida eget metus cras. Aenean eu leo quam. Pellentesque ornare."
          }
        />
        <Stepper
          last={true}
          count={"04"}
          title={"Lorem ipsum"}
          content={
            "Nulla vitae elit libero elit non porta gravida eget metus cras. Aenean eu leo quam. Pellentesque ornare."
          }
        />
      </div>
    </div>
  );
}

export const Stepper = ({
  count,
  title,
  content,
  last = false,
}: {
  count: string;
  title: string;
  content: string;
  last?: boolean;
}) => {
  return (
    <div>
      <div className="flex items-center">
        <div className=" flex h-[60px] w-[60px] min-w-[60px] items-center justify-center rounded-full bg-lightBlue text-[22px] font-bold text-accent">
          {count}
        </div>
        {!last && (
          <div className=" hidden h-[1px] w-full border border-[#A4AEC633] md:block"></div>
        )}
      </div>
      <div className="mt-5 text-[19px] font-bold text-altBlack ">{title}</div>
      <div className="mt-2 text-base font-medium leading-7">{content}</div>
    </div>
  );
};

export default How;
