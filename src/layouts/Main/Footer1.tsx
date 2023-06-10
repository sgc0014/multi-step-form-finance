import React from "react";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#2E2E2E] pb-10 pt-6 sm:pt-24">
      <div className="container mx-auto max-w-screen-xl ">
        <div className="flex  flex-col flex-wrap items-center justify-center gap-8 sm:flex-row sm:gap-14">
          <div className="mb-2 sm:mb-6 md:mb-0">
            <Link href="/">
              <Image
                src="/assets/images/logo1.svg"
                className="mr-3"
                width={"174"}
                height={"155"}
                alt="FlowBite Logo"
              />
            </Link>
          </div>
          <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <a
              href="https://www.facebook.com/dhulikhelmountainresort"
              className="flex h-8 w-9 items-center justify-center border border-white p-1 text-gray-500 hover:text-gray-900 "
              target="_blank"
            >
              <svg
                width="8"
                height="14"
                viewBox="0 0 8 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.05273 7.5L7.4082 5.16406H5.14844V3.64062C5.14844 2.98047 5.45312 2.37109 6.46875 2.37109H7.50977V0.365234C7.50977 0.365234 6.57031 0.1875 5.68164 0.1875C3.82812 0.1875 2.60938 1.33008 2.60938 3.36133V5.16406H0.527344V7.5H2.60938V13.1875H5.14844V7.5H7.05273Z"
                  fill="#DEDEDE"
                />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@dhulikhelmountainresort1"
              className="flex h-8 w-9 items-center justify-center border border-white p-1 text-gray-500 hover:text-gray-900 "
              target="_blank"
            >
              <svg
                width="10"
                height="15"
                viewBox="0 0 10 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.01531 2.75583C7.62295 2.14887 7.40672 1.36939 7.40689 0.5625H5.63329V10.2069C5.61961 10.7289 5.457 11.2232 5.17971 11.5859C4.90242 11.9486 4.53208 12.1513 4.14668 12.1514C3.33163 12.1514 2.65434 11.2492 2.65434 10.1292C2.65434 8.79139 3.60714 7.78806 4.58865 8.20028V5.7425C2.60842 5.38472 0.875 7.46917 0.875 10.1292C0.875 12.7192 2.45918 14.5625 4.14094 14.5625C5.94324 14.5625 7.40689 12.5792 7.40689 10.1292V5.23694C8.12608 5.93683 8.98956 6.31234 9.875 6.31028V3.90694C9.875 3.90694 8.79592 3.97694 8.01531 2.75583Z"
                  fill="#DEDEDE"
                />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/dmrnepal/?hl=en"
              className="flex h-8 w-9 items-center justify-center border border-white p-1 text-gray-500 hover:text-gray-900 "
              target="_blank"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.75 2.76758C4.125 2.76758 2.83008 4.08789 2.83008 5.6875C2.83008 7.3125 4.125 8.60742 5.75 8.60742C7.34961 8.60742 8.66992 7.3125 8.66992 5.6875C8.66992 4.08789 7.34961 2.76758 5.75 2.76758ZM5.75 7.5918C4.70898 7.5918 3.8457 6.75391 3.8457 5.6875C3.8457 4.64648 4.68359 3.80859 5.75 3.80859C6.79102 3.80859 7.62891 4.64648 7.62891 5.6875C7.62891 6.75391 6.79102 7.5918 5.75 7.5918ZM9.45703 2.66602C9.45703 2.28516 9.15234 1.98047 8.77148 1.98047C8.39062 1.98047 8.08594 2.28516 8.08594 2.66602C8.08594 3.04688 8.39062 3.35156 8.77148 3.35156C9.15234 3.35156 9.45703 3.04688 9.45703 2.66602ZM11.3867 3.35156C11.3359 2.4375 11.1328 1.625 10.4727 0.964844C9.8125 0.304688 9 0.101562 8.08594 0.0507812C7.14648 0 4.32812 0 3.38867 0.0507812C2.47461 0.101562 1.6875 0.304688 1.00195 0.964844C0.341797 1.625 0.138672 2.4375 0.0878906 3.35156C0.0371094 4.29102 0.0371094 7.10938 0.0878906 8.04883C0.138672 8.96289 0.341797 9.75 1.00195 10.4355C1.6875 11.0957 2.47461 11.2988 3.38867 11.3496C4.32812 11.4004 7.14648 11.4004 8.08594 11.3496C9 11.2988 9.8125 11.0957 10.4727 10.4355C11.1328 9.75 11.3359 8.96289 11.3867 8.04883C11.4375 7.10938 11.4375 4.29102 11.3867 3.35156ZM10.168 9.03906C9.99023 9.54688 9.58398 9.92773 9.10156 10.1309C8.33984 10.4355 6.5625 10.3594 5.75 10.3594C4.91211 10.3594 3.13477 10.4355 2.39844 10.1309C1.89062 9.92773 1.50977 9.54688 1.30664 9.03906C1.00195 8.30273 1.07812 6.52539 1.07812 5.6875C1.07812 4.875 1.00195 3.09766 1.30664 2.33594C1.50977 1.85352 1.89062 1.47266 2.39844 1.26953C3.13477 0.964844 4.91211 1.04102 5.75 1.04102C6.5625 1.04102 8.33984 0.964844 9.10156 1.26953C9.58398 1.44727 9.96484 1.85352 10.168 2.33594C10.4727 3.09766 10.3965 4.875 10.3965 5.6875C10.3965 6.52539 10.4727 8.30273 10.168 9.03906Z"
                  fill="#DEDEDE"
                />
              </svg>
            </a>
          </div>
          <div className="flex w-full flex-1 flex-col flex-wrap justify-center sm:w-auto sm:flex-row sm:justify-between ">
            <div>
              <h2 className=" text-xl  text-white">Head Office</h2>
              <div className="mb-3 mt-4 h-1 w-16 bg-white" />
              <ul className="text-sm  text-white">
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Dhulikhel Mountain Resort
                  </a>
                </li>
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Sinamangal-9, Kathmandu
                  </a>
                </li>
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Phone: +977 01 4520776/778
                  </a>
                </li>
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Email: sales@dmrnepal.com
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className=" text-xl  text-white">
                Dhulikhel Mountain Resort
              </h2>
              <div className="mb-3 mt-4 h-1 w-16 bg-white" />
              <ul className="text-sm  text-white">
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Dhulikhel, Khawa
                  </a>
                </li>
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Phone: +977 011 490660/662/664
                  </a>
                </li>
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Email: info@dmrnepal.com
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className=" text-xl  text-white">Services</h2>
              <div className="mb-3 mt-4 h-1 w-16 bg-white" />
              <ul className="text-sm  text-white">
                <li className="mb-2 ">
                  <a href="#" className="hover:underline">
                    Download Brochures
                  </a>
                </li>
                <li className="mb-2 ">
                  <Link href="/contact" className="hover:underline">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-white sm:mx-auto lg:my-8" />
        <div className="px-2 sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-[#ddd] sm:text-center">
            Copyright © 2023{" "}
            <a href="#" className="hover:underline">
              Dhulikhel Mountain Resort.
            </a>{" "}
            All Right Reserve. Privacy policy
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
