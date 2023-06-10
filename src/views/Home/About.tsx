import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function About() {
  return (
    <div className="my-12">
      <div className="flex h-[500px] w-full  align-middle container xs ">
        <img
          className="w-1/3 object-cover"
          src={"/assets/images/landing/hero.png"}
          alt={"hero"}
        />
        <div className="flex  w-full items-center p-16">
          <div>
            <StyledHeader title={"ABOUT US"} />
            <h1 className="mb-4 mt-4 text-3xl font-normal">
              Lorem ipsum dolor sit amet consectetur.
            </h1>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet consectetur Lorem ipsum ..
            </p>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet consectetur Lorem ipsum ..
            </p>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet consectetur Lorem ipsum ..
            </p>
            <div>
              <ul className="list-disc ml-4">
                <li className="text-grey">Loream ipsum</li>
                <li className="text-grey">Loream ipsum</li>
                <li className="text-grey">Loream ipsum</li>
              </ul>
            </div>
            <div className="mt-6">
              <Button className="max-w-[150px] text-sm" variant={"accent"} size={"lg"}>
                Read More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
