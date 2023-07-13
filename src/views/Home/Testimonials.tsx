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
    <div className="my-32">
      <div className="xs container flex  w-full justify-between gap-16  align-middle lg:h-[500px]">
        <div className="w-full items-center  pt-12 md:w-1/2 ">
          <div>
            <h1 className="mb-6  text-accent md:text-base">Testimonials</h1>
            <h2 className="mb-6 text-2xl font-medium text-black md:text-4xl">
              They Are Awesome!
            </h2>
            <Slider {...settings}>
              <div>
                <p className=" mb-4 mt-4 text-sm font-normal text-grey">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Utelit tellus, luctus nec ullamcorper mattis. Lorem ipsum
                  dolor sit amet, consectetur adipiscing elit. Utelit tellus,
                  luctus nec ullamcorper mattis.Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit. Utelit tellus, luctus nec
                  ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit. Utelit tellus, luctus nec ullamcorper
                  mattis.Lorem ipsum dolor sit amet, consectetur adipiscing
                  elit. Utelit tellus, luctus nec ullamcorper mattis.
                </p>

                <div className="flex items-center gap-4">
                  <div className="h-[3px] w-[31px] bg-accent" />
                  <p className="text-xl font-medium text-accent md:text-3xl">
                    Jone Stones{" "}
                  </p>
                  <p className="ml-4 text-base font-medium text-accent md:text-base">
                    Chairman, ABC company
                  </p>
                </div>
              </div>
              <div>
                <p className=" mb-4 mt-4 text-sm font-normal text-grey">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Utelit tellus, luctus nec ullamcorper mattis. Lorem ipsum
                  dolor sit amet, consectetur adipiscing elit. Utelit tellus,
                  luctus nec ullamcorper mattis.Lorem ipsum dolor sit amet,
                  consectetur adipiscing elit. Utelit tellus, luctus nec
                  ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit. Utelit tellus, luctus nec ullamcorper
                  mattis.Lorem ipsum dolor sit amet, consectetur adipiscing
                  elit. Utelit tellus, luctus nec ullamcorper mattis.
                </p>

                <div className="flex items-center gap-4">
                  <div className="h-[3px] w-[31px] bg-accent" />
                  <p className="text-xl font-medium text-accent md:text-3xl">
                    Jone Stones{" "}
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
          className="hidden w-1/3 object-cover md:block"
          src={"/assets/images/landing/testimonial.png"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default Testimonials;
