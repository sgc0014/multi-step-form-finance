/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import Link from "next/link";
import React from "react";

function NewsCard({ item }: any) {
  return (
    <div className="relative">
      <img
        alt={item?.title}
        className=" h-[320px] w-full md:h-[450px] md:w-[400px]"
        src={item?.imgUrl}
      />
      <div className="flex h-[51px] items-center justify-center bg-[#60697B]">
        <p className="text-center font-bold text-white">{item?.title}</p>
      </div>
    </div>
  );
}

export default NewsCard;
