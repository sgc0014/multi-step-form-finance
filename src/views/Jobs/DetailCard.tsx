/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/restrict-template-expressions */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { format } from "date-fns";
import Link from "next/link";
import React from "react";

function DetailCard({ data }: any) {
  return (
    <div>
      <div className="xs container flex w-full  flex-col-reverse gap-16  p-20 align-middle md:flex-row">
        <Card className="w-full">
          <CardContent className="w-full p-0 ">
            <img
              className="h-[505px] w-full object-cover"
              src={data?.imgUrl ?? "/assets/images/job.png"}
              alt={"job"}
            />
          </CardContent>

          <CardHeader>
            <div className="flex items-center justify-between">
              <p className="pb-3 text-left text-sm text-orange">
                {data?.dateFrom &&
                  `${format(new Date(data?.dateFrom), "dd LLL yyyy")}` +
                    "-" +
                    `${format(new Date(data?.dateTo), "dd LLL yyyy")}`}
              </p>
              <Link href="/contact">
                <Button
                  className="w-36"
                  variant={"accentDefault"}
                  size={"default"}
                >
                  Contact Us
                </Button>
              </Link>
            </div>
            <div className="flex flex-col justify-between md:flex-row md:items-end">
              <div className="max-w-sm">
                <div className="mb-4 grid grid-cols-2 gap-44">
                  <p className="text-sm font-bold">Company</p>
                  <p className="text-sm font-bold">{data?.company}</p>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-44">
                  <p className="text-sm font-bold">Category</p>
                  <p className="text-sm font-bold">{data?.category}</p>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-44">
                  <p className="text-sm font-bold">Min. Qualification</p>
                  <p className="text-sm font-bold">{data?.qualification}</p>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-44">
                  <p className="text-sm font-bold">Salary</p>
                  <p className="text-sm font-bold">Rs. {data?.salary}</p>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-44">
                  <p className="text-sm font-bold">Place</p>
                  <p className="text-sm font-bold">{data?.place}</p>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-44">
                  <p className="text-sm font-bold">Required Number</p>
                  <p className="text-sm font-bold">{data?.noOfOpening}</p>
                </div>
              </div>
              <div>
                <div className=" mb-5 mt-5 flex items-center gap-3 md:mb-0 md:mt-0">
                  <p className="text-xl">Share on</p>

                  <img src={"/assets/images/landing/fb.svg"} />
                  <img src={"/assets/images/landing/twitter.svg"} />
                  <img src={"/assets/images/landing/insta.svg"} />
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

export default DetailCard;
