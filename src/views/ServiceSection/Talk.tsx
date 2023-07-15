import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function TalkSection() {
  return (
    <div className="container mx-auto flex items-start gap-10">
      <div className="grid grid-cols-2 gap-5 md:w-1/2 ">
        <div className="">
          <img
            src="/assets/images/s1.png"
            className="h-[347px] w-[347px] rounded-[8px] object-cover"
          />
        </div>
        <div className="">
          <div className="flex h-[200px] w-[287px] flex-col items-center justify-center rounded-[8px] bg-accent ">
            <h2 className="text-[44px] font-bold text-white">5000+</h2>
            <p className="pt-5 font-medium text-white">Satisfied Customers</p>
          </div>
          <img
            src="/assets/images/s2.png"
            className="mt-[8px] h-[231px] w-[347px] rounded-[8px] object-cover"
          />
        </div>
      </div>
      <div className="flex flex-col items-stretch justify-between text-left md:w-1/2  ">
        <StyledHeader main title={"Let’s Talk"} />
        <p className="mb-8 text-xl font-medium leading-8 text-grey">
          Lorem ipsum dolor sit amet consectetur. Tincidunt blandit ut dolor sit
          dictum et iaculis.interdum. Fuscedapibus,
        </p>
        <p className="mb-8 text-base font-medium leading-8 text-grey">
          Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis
          vestibulum. Maecenas faucibus mollis interdum. Fusce dapibus, tellus
          ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa
          justo sit amet risus.
        </p>
        <Button
          className="w-36 rounded-full"
          variant={"accentDefault"}
          size={"default"}
        >
          Join Us
        </Button>
      </div>
    </div>
  );
}

export default TalkSection;
