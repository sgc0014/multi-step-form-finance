import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function Hero() {
  return (
    <div>
      <div
        className="bg-[linear-gradient(180deg, #0C4DA2 0%, rgba(30, 47, 205, 0) 100%); ] relative flex h-[100vh] w-full bg-[url('/assets/images/landing/hero.png')]
bg-cover  bg-center align-middle"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              " linear-gradient(180deg, #0C4DA2 0%, rgba(30, 47, 205, 0) 100%)",
          }}
        ></div>
        <div className="absolute left-[5vw] top-[27vh] max-w-[75%]  text-white">
          <h2 className=" text-2xl font-extrabold md:leading-[70px] md:text-6xl">
            Nepal’s most trusted recruitment agency
          </h2>
          <p className="mt-7 text-sm font-medium leading-[33.6px] md:text-xl">
            SAAN Nepal is a trusted and reliable recruitment agency based in
            Nepal, dedicated to providing exceptional staffing solutions to both
            local and international clients.
          </p>
          <Button
            className="mt-14 w-36 rounded-full text-xs md:text-sm"
            variant={"accentDefault"}
            size={"default"}
          >
            Read More
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
