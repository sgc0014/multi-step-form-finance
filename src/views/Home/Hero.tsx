import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function Hero() {
  return (
    <div>
      <div className="flex h-[100vh] w-full align-middle">
        <div className="flex  w-1/2 items-center p-16">
          <div>
            <StyledHeader title={"LET’S CONNECT"} />
            <h1 className="mb-4 mt-4 text-5xl font-normal">
              Lorem Ipsume lorem impsu
            </h1>
            <p className=" mb-4 mt-4 font-normal">
              Lorem ipsum dolor sit amet consectetur Lorem ipsum ..
            </p>
            <div className="mt-6">

            <Button variant={"outline"} size={'lg'}>Connect With Us</Button>
            </div>
          </div>
        </div>
        <img
          className="w-1/2 object-cover"
          src={"/assets/images/landing/hero.png"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default Hero;
