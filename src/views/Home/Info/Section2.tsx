/* eslint-disable */
import React from "react";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const Section2 = ({ images }: any) => {
  return (
    <div className="flex w-full flex-col  md:w-1/2 ">
      <img
        className="  h-[197px] md:w-[86%]  object-cover shadow"
        src={images[0]}
      />

      <img
        className=" mt-5  h-[295px]   object-cover shadow "
        src={images[1]}
      />
    </div>
  );
};

export default Section2;
