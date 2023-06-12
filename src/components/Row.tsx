import React from "react";
import { Button } from "@/components/ui/button";

function Row({
  imgUrl,
  reverse = false,
  title,
  content,
}: {
  imgUrl: string;
  title: string;
  content: string;
  reverse?: boolean;
}) {
  return (
    <div className="mt-24 flex flex-col flex-wrap justify-center gap-10 md:flex-row md:gap-28 lg:flex-nowrap">
      <div className={`${reverse ? "lg:order-last" : "order-first"} md:w-1/2`}>
        <img src={imgUrl} className=" w-full object-cover" />
      </div>
      <div className="md:w-1/2">
        <div className="w-full  items-center pt-12 text-left ">
          <div>
            <h1 className="mb-6 text-4xl font-medium text-black">
              {title ?? ""}
            </h1>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              {content ?? ""}
            </p>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.
            </p>
          </div>
          <div className="mt-6">
            <Button className="w-36" variant={"accentDefault"} size={"default"}>
              Read More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Row;
