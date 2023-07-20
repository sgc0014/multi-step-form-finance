import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function Services() {
  return (
    <div className="my-19 pt-1">
      <div className="xs container flex  w-full flex-col-reverse  gap-16 align-middle md:h-[500px]  md:flex-row">
        <img
          className="w-full object-cover md:w-1/3"
          src={"/assets/images/landing/about.svg"}
          alt={"hero"}
        />
        <div className="w-full  items-center pt-12 ">
          <StyledHeader singleLine title="About us" />

          <div>
            <h1 className="mb-6  text-4xl font-medium text-black">
              About SAAN NEPAL
            </h1>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis.
            </p>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.
            </p>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
