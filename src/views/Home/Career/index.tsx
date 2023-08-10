import Row from "@/components/Row";
import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import NewsCard from "@/views/Jobs/NewsCard";
import Link from "next/link";
import React from "react";
import Slider from "react-slick";

function Career() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <div className="my-24 md:my-32">
      <div className="xs container mx-auto text-center">
        <div className="flex items-center justify-between">
          <div>
            <StyledHeader main title="Careers" />
          </div>
          <Link href={"/jobs"}>
            <Button className="px-0 py-0" variant={"plain"}>
              View All{"->"}
            </Button>
          </Link>
        </div>

        <div className="mt-16 hidden grid-cols-1 gap-9 sm:grid-cols-2 md:grid lg:grid-cols-3">
          <NewsCard />
          <NewsCard />
          <NewsCard />
        </div>
        <div className="relative mt-16 w-full md:hidden ">
          <Slider {...settings}>
            <div>
              <NewsCard />
            </div>
            <div>
              <NewsCard />
            </div>
            <div>
              <NewsCard />
            </div>
          </Slider>
        </div>
      </div>
    </div>
  );
}

export default Career;
