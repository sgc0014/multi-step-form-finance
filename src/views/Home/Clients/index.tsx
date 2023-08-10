import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import Slider from "react-slick";

function Clients() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div className=" my-24 md:my-32">
      <div className="xs container flex  w-full flex-col justify-between  gap-16 align-middle md:flex-row ">
        <div className="w-full items-center   md:w-[39%] ">
          <div>
            <StyledHeader className="text-left" title="OUR CLIENTS" />
            <StyledHeader main title="Trusted by over 300+ clients" />
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              We bring solutions to make life easier for our customers.
            </p>
            <Link href={"/jobs"}>
              <Button className="p-0" variant={"plain"}>
                View All{"->"}
              </Button>
            </Link>
          </div>
        </div>
        <div className="relative hidden w-full md:block md:w-[70%]">
          <Slider {...settings}>
            <div>
              <div>
                <div className="flex justify-between">
                  <img src={"/assets/images/landing/clients/1.png"} />
                  <img src={"/assets/images/landing/clients/2.png"} />
                  <img src={"/assets/images/landing/clients/3.png"} />
                  <img src={"/assets/images/landing/clients/4.png"} />
                </div>
                <div className=" mt-5 flex justify-between">
                  <img src={"/assets/images/landing/clients/1.png"} />
                  <img src={"/assets/images/landing/clients/2.png"} />
                  <img src={"/assets/images/landing/clients/3.png"} />
                  <img src={"/assets/images/landing/clients/4.png"} />
                </div>
              </div>
            </div>
            <div>
              <div>
                <div className="flex justify-between">
                  <img src={"/assets/images/landing/clients/1.png"} />
                  <img src={"/assets/images/landing/clients/2.png"} />
                  <img src={"/assets/images/landing/clients/3.png"} />
                  <img src={"/assets/images/landing/clients/4.png"} />
                </div>
                <div className=" mt-5 flex justify-between">
                  <img src={"/assets/images/landing/clients/1.png"} />
                  <img src={"/assets/images/landing/clients/2.png"} />
                  <img src={"/assets/images/landing/clients/3.png"} />
                  <img src={"/assets/images/landing/clients/4.png"} />
                </div>
              </div>
            </div>
          </Slider>
        </div>
        <div className="relative w-full  md:hidden md:w-[70%]">
          <Slider {...settings}>
            <div>
              <div>
                <div className="flex justify-between">
                  <img src={"/assets/images/landing/clients/1.png"} />
                  <img src={"/assets/images/landing/clients/2.png"} />
                </div>
                <div className=" mt-5 flex justify-between">
                  <img src={"/assets/images/landing/clients/3.png"} />
                  <img src={"/assets/images/landing/clients/4.png"} />
                </div>
              </div>
            </div>
            <div>
              <div>
                <div className="flex justify-between">
                  <img src={"/assets/images/landing/clients/1.png"} />
                  <img src={"/assets/images/landing/clients/2.png"} />
                 
                </div>
                <div className=" mt-5 flex justify-between">
                 
                  <img src={"/assets/images/landing/clients/3.png"} />
                  <img src={"/assets/images/landing/clients/4.png"} />
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </div>
    </div>
  );
}

export default Clients;
