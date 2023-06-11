/* eslint-disable */
import React from "react";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

const Section1 = ({ images }: any) => {
  return (
    <div className="flex w-full flex-col pt-4 md:w-1/2">
      <img className=" h-[425px] w-full  object-cover shadow" src={images[0]} />
    </div>
  );
};

export default Section1;
