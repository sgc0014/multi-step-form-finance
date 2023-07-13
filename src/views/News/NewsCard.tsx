import Link from "next/link";
import React from "react";

function NewsCard() {
  return (
    <Link href={"/news/1"}>
      <div className="relative">
        <img
          className=" h-[450px] w-[400px]"
          src={"/assets/images/landing/register.png"}
        />
        <div className="flex h-[51px] items-center justify-center bg-[#60697B]">
          <p className="text-center font-bold text-white">
            Company Registration{" "}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default NewsCard;
