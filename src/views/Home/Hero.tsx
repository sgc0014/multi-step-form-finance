import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function Hero() {
  return (
    <div>
      <div className="flex h-[100vh] w-full bg-[url('/assets/images/bg.png')]  bg-cover align-middle">
        <div className="container flex   w-full align-middle">
          <div className="flex  w-1/2 items-center ">
            <div>
              <StyledHeader title="Welcome to saannepal" />
              <h1 className=" text-6xl font-medium text-black">
                Trust Us! We
                <br /> Will Build Your Success{" "}
              </h1>
              <p className=" mb-4 mt-4 font-normal">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut{" "}
                <br /> elit tellus, luctus nec ullamcorper mattis.
              </p>
              <div className="mt-6">
                <Button
                  className="w-36"
                  variant={"accentDefault"}
                  size={"default"}
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
          <div className="relative w-1/2 object-cover">
            <img
              className="h-[calc(100vh -  120px)] absolute bottom-0 object-cover"
              src={"/assets/images/landing/hero.png"}
              alt={"hero"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
