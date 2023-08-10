import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  const data = [
    "CSER Policy Statement",
    "Quality Policy",
    "Whistle Blower Policy",
    "Anti-human trafficking and modern",
    "Slavery prohibition Policy",
    "Privacy Policy",
  ];
  const data1 = [
    " Ministry of Labour, Employment and Social Security",
    "Department of Foreign Employment",
    "Foreign Employment Promotion Board",
    "Nepal Association of Foreign Employment Agencies",
  ];
  return (
    <footer className="mt-6  bg-[#F0F0F0] pb-10 pt-10 md:mt-14">
      <div className="container mx-auto max-w-screen-xl ">
        <div className="flex flex-col items-start justify-center gap-8 sm:flex-row sm:gap-14">
          <div className="mb-2 flex h-full flex-col items-start justify-between sm:mb-6 sm:w-1/3 md:mb-0">
            <Link href="/">
              <Image
                src="/assets/images/logo.svg"
                className="mr-3"
                width={"174"}
                height={"155"}
                alt="FlowBite Logo"
              />
            </Link>
            <p className="mt-7 text-sm text-black">
              SAAN Nepal is an officially authorized and licensed recruitment
              agency in Nepal, licensed by the Government of Nepal. Our company
              specializes in providing exceptional recruitment services for all
              levels of positions, from entry-level to top-level roles.
            </p>
          </div>

          <div className="flex w-full flex-1 flex-col  justify-center sm:w-auto sm:flex-row sm:justify-between ">
            <div>
              <h2 className=" text-xl font-semibold text-black  ">Support:</h2>
              <div className="mb-3 mt-4 h-1 w-16 " />
              <ul className="pt-4 text-sm  ">
                {data.map((el) => (
                  <li
                    key={el}
                    className="mb-2 list-disc font-medium text-black "
                  >
                    <a href="#" className="hover:underline">
                      {el}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mt-5 text-xl font-semibold text-black sm:mt-0 ">
                Useful Links:
              </h2>
              <div className="mb-3 mt-4 h-1 w-16 bg-white" />
              <ul className="list-disc pt-4 text-sm  ">
                {data1.map((el) => (
                  <li key={el} className="mb-2 font-medium text-black ">
                    <a href="#" className="hover:underline">
                      {el}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-white sm:mx-auto lg:my-8" />
        <div className="justify-between px-2 sm:flex sm:items-center">
          <div className="">
            <div className="mb-5 flex items-center gap-3 md:mb-0">
              <p className="text-sm text-black"> Follow Us: </p>
              <img src={"/assets/images/landing/fb.svg"} />
              <img src={"/assets/images/landing/twitter.svg"} />
              <img src={"/assets/images/landing/insta.svg"} />
            </div>
          </div>
          <span className="mt-5 text-right  text-sm text-black sm:text-center">
            @ Copyright 2023{" "}
            <a href="#" className="hover:underline">
              saannepal.com
            </a>{" "}
            | Website by brainztechs
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
