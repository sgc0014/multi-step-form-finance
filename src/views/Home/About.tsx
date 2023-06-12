import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function About() {
  return (
    <div className="my-12">
      <div className="xs container flex  h-[500px] w-full gap-16  align-middle">
        <div className="pt-12  w-full items-center ">
          <div>
            <h1 className="text-4xl  font-medium text-black mb-6">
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

            <div className="mt-6">
              <Button
                className="w-36"
                variant={"accentDefault"}
                size={"default"}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
        <img
          className="w-1/3 object-cover"
          src={"/assets/images/landing/about.svg"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default About;
