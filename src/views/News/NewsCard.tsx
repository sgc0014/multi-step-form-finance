import Link from "next/link";
import React from "react";

function NewsCard() {
  return (
    <Link href={"/news/1"}>
      <div className="">
        <p className="pb-3 text-left text-sm text-orange">
          Published Date: 19th May 2023
        </p>
        <h3 className="text-left text-xl font-medium text-black">
          Lorem ipsum dolor sit amet, con s ectetur adipiscing{" "}
        </h3>
        <p className="pt-3 text-left text-sm text-grey">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum
          dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, Lorem
          ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor
          sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Lorem ipsum dolor sit amet, Lorem ipsum
          dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Lorem ipsum dolor sit amet,
        </p>
      </div>
    </Link>
  );
}

export default NewsCard;
