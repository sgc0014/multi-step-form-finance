import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function TalkSection() {
  return (
    <div className="container mx-auto flex items-start gap-10">
      <div className="hidden gap-5 md:grid md:w-1/2 md:grid-cols-2 ">
        <div className="hidden md:block">
          <img
            src="/assets/images/s1.png"
            className="h-[347px] w-[347px] rounded-[8px] object-cover"
          />
        </div>
        <div className="hidden md:block">
          <div className="flex h-[200px] w-[287px] flex-col items-center justify-center rounded-[8px] bg-accent ">
            <h2 className="text-[44px] font-bold text-white">300+</h2>
            <p className="pt-5 font-medium text-white">clients worldwide</p>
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
          We are delighted to engage in a comprehensive discussion about the
          requirements of your organization. If you require any additional
          information, please feel free to contact us at your convenience.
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
