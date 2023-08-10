/* eslint-disable react/no-unescaped-entities */
import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";
import Slider from "react-slick";

function Testimonials() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div className="my-24 md:my-32">
      <div className="xs container md:hidden">
        <h1 className="mb-2 font-medium text-accent md:text-base">
          Testimonials
        </h1>
        <h2 className="mb-6 text-2xl font-medium text-black md:text-4xl">
          They Are Awesome!
        </h2>
      </div>
      <div className="xs container flex w-full flex-col-reverse justify-between gap-8 align-middle md:flex-row  md:gap-16 lg:h-[500px]">
        <div className="w-full items-center  md:w-1/2 md:pt-12 ">
          <div>
            <div className="hidden md:block">
              <h1 className="mb-6  font-medium text-accent md:text-base">
                Testimonials
              </h1>
              <h2 className="mb-6 text-2xl font-medium text-black md:text-4xl">
                They Are Awesome!
              </h2>
            </div>
            <Slider {...settings}>
              <div>
                <p className=" mb-4 text-sm font-normal text-grey md:mt-4">
                  We would like to express our utmost satisfaction in
                  collaborating with your esteemed team at SAAN Nepal. The
                  exceptional professionalism exhibited by your team has
                  surpassed industry standards and our own expectations. Working
                  with a firm that not only comprehends and accommodates
                  customer requests, but also adds value through innovative
                  approaches and ideas, has been a true pleasure. We sincerely
                  appreciate and are genuinely delighted by your diligent
                  efforts, viewing this partnership as the initiation of a
                  long-term mutually advantageous relationship. Thank you for
                  your outstanding contributions!
                </p>

                <div className="mb-4 flex items-center gap-4">
                  <div className="h-[3px] w-[31px] bg-accent" />
                  <p className="text-xl font-medium text-accent md:text-3xl">
                    (Client A)
                  </p>
                  <p className="ml-4 text-base font-medium text-accent md:text-base">
                    Chairman, ABC company
                  </p>
                </div>
              </div>
              <div>
                <p className=" mb-4 mt-4 text-sm font-normal text-grey">
                  Over the course of 8 years, our experience working with SAAN
                  Nepal has been nothing short of exceptional. The team's
                  consistent responsiveness and invaluable support have
                  streamlined the recruitment process, offering us ease and
                  peace of mind. We confidently recommend SAAN Nepal to any
                  organization seeking superior staffing solutions in Nepal, as
                  they consistently deliver top-quality results.
                </p>

                <div className="flex items-center gap-4">
                  <div className="h-[3px] w-[31px] bg-accent" />
                  <p className="text-xl font-medium text-accent md:text-3xl">
                    (Client B)
                  </p>
                  <p className="ml-4 text-base font-medium text-accent md:text-base">
                    Chairman, ABC company
                  </p>
                </div>
              </div>
              <div>
                <p className=" mb-4 mt-4 text-sm font-normal text-grey">
                  We express our heartfelt gratitude for your long standing
                  partnership since 2013. Your exceptional services have
                  consistently met our expectations, and we trust in your
                  continued provision of foreign worker recruitment services
                  characterized by quality, efficiency, integrity, and
                  transparency. It has been a true pleasure conducting business
                  with you, and we eagerly anticipate a continued fruitful and
                  trustworthy collaboration in the future.
                </p>

                <div className="mb-4 flex items-center gap-4">
                  <div className="h-[3px] w-[31px] bg-accent" />
                  <p className="text-xl font-medium text-accent md:text-3xl">
                    (Client C)
                  </p>
                  <p className="ml-4 text-base font-medium text-accent md:text-base">
                    Chairman, ABC company
                  </p>
                </div>
              </div>
            </Slider>
          </div>
        </div>
        <img
          className="max-h-80 w-full object-cover md:block md:w-1/3"
          src={"/assets/images/landing/testimonial.png"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default Testimonials;
