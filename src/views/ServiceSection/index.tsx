import Services from "@/components/Services";
import React from "react";
import How from "./How";
import CountInfo from "./Count";
import TalkSection from "./Talk";

function ServiceSection() {
  return (
    <div>
      <h1 className="mb-4 mt-32 text-center text-[48px] font-bold text-black">
        Our Services
      </h1>
      <p className="mb-20  text-center text-base leading-8 text-grey">
      We serve as a bridge connecting employees and employers, facilitating the fulfillment of their respective employment needs.

      </p>
      <Services />
      <How />
      <CountInfo />
      <TalkSection />
    </div>
  );
}

export default ServiceSection;
