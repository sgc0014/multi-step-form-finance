import StyledHeader from "@/components/StyledHeader";
import React from "react";

function How() {
  return (
    <div className="container my-24 w-full  ">
      <StyledHeader main title={"How We Do It?"} />

      <p className="mb-8 text-xl font-medium leading-8 text-grey">
        Our recipe for success lies in our meticulous planning, unwavering
        commitment, and continuous innovation. By combining these elements, we
        consistently deliver exceptional results for our clients, setting the
        stage for their achievement and our own growth.
      </p>
      <div className="grid gap-12 md:grid-cols-4 md:gap-0">
        <Stepper
          count={"01"}
          title={"Right person"}
          content={
            "We diligently ensure that each candidate is a suitable fit for the job, meticulously assessing their qualifications and suitability to ensure optimal alignment."
          }
        />
        <Stepper
          count={"02"}
          title={"Right place"}
          content={
            "We prioritize the alignment between candidates and their prospective workplaces, meticulously ensuring that the chosen environment is conducive to their professional development and overall satisfaction."
          }
        />
        <Stepper
          count={"03"}
          title={"Right time"}
          content={
            "We guarantee timely completion of every job, providing significant benefits to both our candidates and clients. This commitment to punctuality not only ensures candidates' satisfaction by delivering opportunities promptly, but also contributes to our clients' success by meeting their staffing needs efficiently."
          }
        />
        <Stepper
          last={true}
          count={"04"}
          title={"Consistency"}
          content={
            "Our key to achieving success stems from our consistent practice of placing individuals with the right skills and qualifications in suitable positions at the opportune moment."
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
    <div className="relative ">
      <div className="flex items-center">
        <div className=" flex h-[60px] w-[60px] min-w-[60px] items-center justify-center rounded-full bg-lightBlue text-[22px] font-bold text-accent">
          {count}
        </div>
        {!last && (
          <div className=" hidden h-[1px] w-full border border-[#A4AEC633] md:block"></div>
        )}
        {!last && (
          <div className="absolute bottom-[-25px] left-2 h-[1px] w-[10%] rotate-90 border border-[#A4AEC633] sm:hidden"></div>
        )}
      </div>
      <div className="mt-5 text-[19px] font-bold text-altBlack ">{title}</div>
      <div
        className={`mt-2 text-base font-medium leading-7 ${
          !last ? "md:w-[85%]" : ""
        } `}
      >
        {content}
      </div>
    </div>
  );
};

export default How;
