/* eslint-disable react/display-name */
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";

function InfoSection() {
  return (
    <div className="my-2 md:my-12 md:pt-1">
      <div className="xs container flex  w-full flex-col-reverse  gap-3 align-middle md:flex-row   md:gap-16">
        <div className="w-full  items-center pt-12 ">
          <div>
            <h1 className="mb-10 text-2xl  font-medium leading-9 text-black md:text-[32px]">
              We adhere to a comprehensive business code of conduct that guides
              our operations with integrity, transparency, and accountability.
            </h1>
            <img
              className="h-[300px] w-full sm:h-[308px] md:hidden md:w-1/3 md:object-cover"
              src={"/assets/images/about/code.svg"}
              alt={"hero"}
            />

            <div className="pl-4">
              <Accordion type="single" collapsible className="w-full ">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <li
                      className={`flex w-full list-none items-center gap-2 text-xl font-medium text-accent`}
                    >
                      <img src={"/assets/images/arrowUp.svg"} alt="arrow" />
                      <span>Code of Conduct</span>
                    </li>
                  </AccordionTrigger>
                  <AccordionContent className=" pl-12 pt-2">
                    <ul className=" list-disc">
                      <li className="color-[#60697B] text-base">
                        Compliance with Nepal and International Legal
                        Requirements
                      </li>
                      <li className="color-[#60697B] text-base">
                        Transparency of Engagement and Confidentiality Valued
                      </li>
                      <li className="color-[#60697B] text-base">
                        Respect for Intellectual Property Rights and
                        Non-Discrimination
                      </li>
                      <li className="color-[#60697B] text-base">
                        Equal and Fair Competition with Respect to Workers&apos;
                        Rights
                      </li>
                      <li className="color-[#60697B] text-base">
                        Provision of a Healthy and Safe Working Environment
                      </li>
                      <li className="color-[#60697B] text-base">
                        Respect for Freedom of Movement and Freely Chosen
                        Employment
                      </li>
                      <li className="color-[#60697B] text-base">
                        Striving to Protect the Environment
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="mt-5 w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <li
                      className={`flex w-full list-none items-center gap-2 text-xl font-medium text-accent`}
                    >
                      <img src={"/assets/images/arrowUp.svg"} alt="arrow" />
                      <span> Anti-Human Trafficking Policy</span>
                    </li>
                  </AccordionTrigger>
                  <AccordionContent className=" pl-8 pt-2">
                    <p className=" pb-2">
                      At SAAN Nepal, we hold the utmost respect for human
                      rights, and as an organization, we are steadfast in our
                      commitment to never engage in any practices that promote
                      or support human trafficking.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="mt-5 w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <li
                      className={`flex w-full list-none items-center gap-2 text-xl font-medium text-accent`}
                    >
                      <img src={"/assets/images/arrowUp.svg"} alt="arrow" />
                      <span> Recruitment Process</span>
                    </li>
                  </AccordionTrigger>
                  <AccordionContent className=" pl-8 pt-2">
                    <p className=" pb-2">
                      The recruitment process at SAAN Nepal follows a structured
                      approach to ensure efficient and effective placements.
                      Here is an overview of our process:
                    </p>
                    <ul className=" list-disc pl-5 ">
                      <li className="color-[#60697B] text-base">
                        Receipt of Demand Letter & Power of Attorney from the
                        Employer
                      </li>
                      <li className="color-[#60697B] text-base">
                        Pre-Approval/Permission from the Department of Labor,
                        Nepal Government
                      </li>
                      <li className="color-[#60697B] text-base">
                        Job Advertisement in National daily newspapers and other
                        media channels to reach a wide pool of job seekers
                      </li>
                      <li className="color-[#60697B] text-base">
                        Handling inquiries and facilitating communication
                        throughout the process
                      </li>
                      <li className="color-[#60697B] text-base">
                        Collection of applications from interested candidates
                      </li>
                      <li className="color-[#60697B] text-base">
                        Compilation of an interview list for submission to the
                        Department of Foreign Employment (DOFE)
                      </li>
                      <li className="color-[#60697B] text-base">
                        Conducting interviews and selection process based on
                        employer requirements
                      </li>
                      <li className="color-[#60697B] text-base">
                        Conducting interviews and selection process based on
                        employer requirements
                      </li>
                      <li className="color-[#60697B] text-base">
                        Facilitating medical screening and bio-medical
                        procedures for selected candidates
                      </li>
                      <li className="color-[#60697B] text-base">
                        Visa processing to ensure legal authorization for
                        employment
                      </li>
                      <li className="color-[#60697B] text-base">
                        Final approval from the Department of Foreign Employment
                        (DOFE)
                      </li>
                      <li className="color-[#60697B] text-base">
                        Preparing necessary documentation and making flight
                        arrangements for successful candidates
                      </li>
                      <li className="color-[#60697B] text-base">
                        Deployment and Post Departure Orientation (PDO)
                        conducted by the SAAN Nepal team
                      </li>
                      <li className="color-[#60697B] text-base">
                        Regular follow-up and feedback collection to ensure
                        candidate satisfaction and employer&apos;s feedback.
                      </li>
                      <li className="color-[#60697B] text-base">
                        Our systematic recruitment process ensures that we
                        source and place qualified candidates while maintaining
                        compliance with regulations and providing reliable
                        support to both employers and job seekers.
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="mt-5 w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <li
                      className={`flex w-full list-none items-center gap-2 text-xl font-medium text-accent`}
                    >
                      <img src={"/assets/images/arrowUp.svg"} alt="arrow" />
                      <span> Transparency</span>
                    </li>
                  </AccordionTrigger>
                  <AccordionContent className=" pl-8 pt-2">
                    <p className=" pb-2">
                      At SAAN Nepal, we prioritize transparency in our
                      recruitment process and strictly refrain from publishing
                      or promoting any false or misleading advertisements for
                      staff and worker hiring. Our commitment to integrity
                      ensures that we provide accurate and honest information to
                      job seekers, fostering trust and credibility in our
                      relationships with employers and candidates.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
        <img
          className=" hidden h-[300px] w-full sm:h-[308px] md:block md:w-1/3 md:object-cover"
          src={"/assets/images/about/code.svg"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default InfoSection;
