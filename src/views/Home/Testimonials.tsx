/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import StyledHeader from "@/components/StyledHeader";
import React from "react";
import Slider from "react-slick";

function Testimonials() {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
  };
  return (
    <div className="container  w-full  bg-[#F8F4F3] pb-12 pt-28 text-center">
      <div className="flex flex-col items-center gap-2">
        <StyledHeader title={"Testimonials"} doubleLine />
        <StyledHeader plain title={"What People Says?"} />
      </div>
      <div className="mt-12">
        <Slider {...settings}>
          <TestimonialCard />
          <TestimonialCard />
          <TestimonialCard />
          <TestimonialCard />
          <TestimonialCard />
        </Slider>
      </div>
    </div>
  );
}

export const TestimonialCard = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className=" flex items-start border-[10px] border-solid border-[#E5E5E5] p-10">
        <div className="flex items-center">
          <img src={"/assets/images/quote.svg"} />
          <img src={"/assets/images/quote.svg"} />
        </div>
        <div className="ml-1 mt-1">
          <p className="italic">
            Lorem ipsum dolor sit amet consectetur. Et ac pulvinar facilisis
          </p>
          <p className="italic">
            Lorem ipsum dolor sit amet consectetur. Et ac pulvinar facilisis
          </p>
          <p className="italic">
            Lorem ipsum dolor sit amet consectetur. Et ac pulvinar facilisis
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-5 pl-4">
        <img src={"/assets/images/avatar.png"} className="rounded-[50%]" />
        <p>User Name</p>
      </div>
    </div>
  );
};

function SampleNextArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <div
      className="absolute right-0 top-[28%] z-10 flex h-[28px] w-[26px] items-center justify-center bg-[#F8F4F3] p-1"
      onClick={onClick}
    >
      <svg
        width="11"
        height="7"
        viewBox="0 0 11 7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M0.250001 3.49999C0.250001 3.40053 0.28951 3.30515 0.359836 3.23482C0.430162 3.16449 0.525545 3.12499 0.625001 3.12499H9.46975L7.1095 0.765485C7.07464 0.730619 7.04698 0.689228 7.02811 0.643673C7.00924 0.598119 6.99953 0.549293 6.99953 0.499985C6.99953 0.450677 7.00924 0.401852 7.02811 0.356298C7.04698 0.310743 7.07464 0.269351 7.1095 0.234485C7.14437 0.199619 7.18576 0.171962 7.23131 0.153093C7.27687 0.134224 7.32569 0.124512 7.375 0.124512C7.42431 0.124512 7.47313 0.134224 7.51869 0.153093C7.56424 0.171962 7.60564 0.199619 7.6405 0.234485L10.6405 3.23449C10.6754 3.26932 10.7031 3.3107 10.722 3.35626C10.7409 3.40182 10.7507 3.45066 10.7507 3.49999C10.7507 3.54931 10.7409 3.59815 10.722 3.64371C10.7031 3.68927 10.6754 3.73065 10.6405 3.76549L7.6405 6.76549C7.60564 6.80035 7.56424 6.82801 7.51869 6.84688C7.47313 6.86575 7.42431 6.87546 7.375 6.87546C7.32569 6.87546 7.27687 6.86575 7.23131 6.84688C7.18576 6.82801 7.14437 6.80035 7.1095 6.76549C7.07464 6.73062 7.04698 6.68923 7.02811 6.64367C7.00924 6.59812 6.99953 6.54929 6.99953 6.49999C6.99953 6.45068 7.00924 6.40185 7.02811 6.3563C7.04698 6.31074 7.07464 6.26935 7.1095 6.23449L9.46975 3.87499H0.625001C0.525545 3.87499 0.430162 3.83548 0.359836 3.76515C0.28951 3.69482 0.250001 3.59944 0.250001 3.49999Z"
          fill="#545454"
        />
      </svg>
    </div>
  );
}

function SamplePrevArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <div
      className="absolute left-0 top-[28%] z-10 flex h-[28px] w-[26px] items-center justify-center bg-[#F8F4F3] p-1"
      onClick={onClick}
    >
      <svg
        width="11"
        height="7"
        viewBox="0 0 11 7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M10.75 3.49999C10.75 3.40053 10.7105 3.30515 10.6402 3.23482C10.5698 3.16449 10.4745 3.12499 10.375 3.12499H1.53025L3.8905 0.765485C3.92536 0.730619 3.95302 0.689228 3.97189 0.643673C3.99076 0.598119 4.00047 0.549293 4.00047 0.499985C4.00047 0.450677 3.99076 0.401852 3.97189 0.356298C3.95302 0.310743 3.92536 0.269351 3.8905 0.234485C3.85563 0.199619 3.81424 0.171962 3.76869 0.153093C3.72313 0.134224 3.67431 0.124512 3.625 0.124512C3.57569 0.124512 3.52687 0.134224 3.48131 0.153093C3.43576 0.171962 3.39436 0.199619 3.3595 0.234485L0.359499 3.23449C0.324577 3.26932 0.296869 3.3107 0.277965 3.35626C0.25906 3.40182 0.249329 3.45066 0.249329 3.49999C0.249329 3.54931 0.25906 3.59815 0.277965 3.64371C0.296869 3.68927 0.324577 3.73065 0.359499 3.76549L3.3595 6.76549C3.39436 6.80035 3.43576 6.82801 3.48131 6.84688C3.52687 6.86575 3.57569 6.87546 3.625 6.87546C3.67431 6.87546 3.72313 6.86575 3.76869 6.84688C3.81424 6.82801 3.85563 6.80035 3.8905 6.76549C3.92536 6.73062 3.95302 6.68923 3.97189 6.64367C3.99076 6.59812 4.00047 6.54929 4.00047 6.49999C4.00047 6.45068 3.99076 6.40185 3.97189 6.3563C3.95302 6.31074 3.92536 6.26935 3.8905 6.23449L1.53025 3.87499H10.375C10.4745 3.87499 10.5698 3.83548 10.6402 3.76515C10.7105 3.69482 10.75 3.59944 10.75 3.49999Z"
          fill="#545454"
        />
      </svg>
    </div>
  );
}

export default Testimonials;
