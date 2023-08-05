/* eslint-disable react/display-name */
import React from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

function InfoSection() {
  return (
    <div className="my-12 pt-1">
      <div className="xs container flex  w-full flex-col-reverse  gap-16 align-middle md:h-[500px]  md:flex-row">
        <div className="w-full  items-center pt-12 ">
          <div>
            <h1 className="mb-10   text-[32px] font-medium leading-9 text-black">
              We adhere to a comprehensive business code of conduct that guides
              our operations with integrity, transparency, and accountability.
            </h1>

            <div className=""></div>
          </div>
        </div>
        <img
          className="w-full object-cover md:w-1/3"
          src={"/assets/images/presi.png"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default InfoSection;
