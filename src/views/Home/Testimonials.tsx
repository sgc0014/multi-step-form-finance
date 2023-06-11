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
      <div className="xs container flex  h-[500px] w-full justify-between  gap-16 align-middle">
        <div className="w-1/2  items-center pt-12 ">
          <div>
            <h1 className="mb-6 text-4xl text-accent">Testimonials</h1>
            <h2 className="mb-6 text-6xl font-medium text-black">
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
                  <div className="h-[8px] w-[31px] bg-orange" />
                  <p className="text-3xl font-medium text-accent">
                    Jone Stones{" "}
                  </p>
                  <p className="ml-4 text-base font-medium text-accent">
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
                  <div className="h-[8px] w-[31px] bg-orange" />
                  <p className="text-3xl font-medium text-accent">
                    Jone Stones{" "}
                  </p>
                  <p className="ml-4 text-base font-medium text-accent">
                    Chairman, ABC company
                  </p>
                </div>
              </div>
            </Slider>
          </div>
        </div>
        <img
          className="w-1/3 object-cover"
          src={"/assets/images/landing/testimonial.png"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default Testimonials;
