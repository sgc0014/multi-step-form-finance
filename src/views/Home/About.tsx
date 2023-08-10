import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

function About() {
  return (
    <div className="my-12 pt-1 md:my-24">
      <div className="xs container flex  w-full flex-col gap-8 align-middle md:h-[500px] md:flex-row  md:gap-16">
        <img
          className="max-h-auto  w-full object-cover md:w-1/3"
          src={"/assets/images/landing/about.svg"}
          alt={"hero"}
        />
        <div className="w-full  items-center md:pt-12 ">
          <div>
            <StyledHeader singleLine title="About Us" />

            <h1 className="mb-6  text-4xl font-medium text-black">About US</h1>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              SAAN Nepal is an officially authorized and licensed recruitment
              agency in Nepal, licensed by the Government of Nepal. Our company
              specializes in providing exceptional recruitment services for all
              levels of positions, from entry-level to top-level roles.
            </p>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              We excel in sourcing competent human resources from Nepal and
              connecting them with international job markets. Our commitment
              lies in delivering outstanding recruitment solutions that cater to
              the needs of both job seekers and employers.
            </p>

            <div className="mt-6">
              <Link href="/about">
                <Button
                  className="w-36 rounded-full"
                  variant={"accentDefault"}
                  size={"default"}
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
