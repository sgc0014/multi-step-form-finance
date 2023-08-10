import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function Message() {
  return (
    <div className="my-5 md:my-12 pt-1" id={"message"}>
      <h1 className="mb-10  text-center text-2xl font-bold text-black md:text-[40px]">
        Message From Chairman
      </h1>
      <div className="xs container flex  w-full flex-col-reverse gap-8 md:gap-16 align-middle md:h-[500px]  md:flex-row">
        <div className="w-full  items-center md:pt-12 ">
          <div>
            <p className="mb-2  md:mb-4 md:mt-4 md:text-sm font-normal text-grey">
              It is with great pleasure that we introduce SAAN Nepal Pvt. Ltd.,
              a distinguished manpower consultancy firm headquartered in
              Kathmandu, Nepal. Renowned for our exceptional services, we
              specialize in providing superior recruitment solutions across
              diverse industries, encompassing Construction, Hospitality,
              Manufacturing, Production, Security, Engineering, IT, Sales and
              Administration. Backed by 15 years of extensive immigration
              experience, our specialized team has fostered an expansive
              network, enabling us to customize our services to meet the unique
              demands of each client.
            </p>
            <p className=" mb-4 mt-4 md:text-sm font-normal text-grey">
              At SAAN Nepal, our utmost priority is to forge strong alliances
              between employers and top-notch talent, thereby establishing a
              resilient workforce for your esteemed organization. We eagerly
              anticipate the opportunity to meet you and extend our unwavering
              support in sourcing the desired workforce you seek. Our unwavering
              commitment lies in assisting you to enhance your market share and
              achieve cost optimization. We express our deepest gratitude for
              considering SAAN Nepal Pvt. Ltd. as your trusted recruitment
              partner.
            </p>
            <p className=" mb-4 mt-4 md:text-sm font-normal text-grey">
              With utmost respect,
            </p>
            <p className=" mb-4 mt-4 md:text-sm font-normal text-grey">
              Nawal Kishor Yadav
            </p>
            <p className=" mb-4 mt-4 md:text-sm font-normal text-grey">
              Chairman, SAAN Nepal Pvt. Ltd.
            </p>
          </div>
        </div>
        <img
          className="w-full object-cover md:w-1/3"
          src={"/assets/images/presi.png"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default Message;
