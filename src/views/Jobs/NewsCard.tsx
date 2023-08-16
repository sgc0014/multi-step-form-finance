/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/restrict-template-expressions */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { format } from "date-fns";
import Link from "next/link";
import React from "react";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function NewsCard({ item }: any) {
  return (
    <Link href={`/jobs/${item?.id}`}>
      <Card className="shadow-[0px_8px_24px_rgba(149, 157, 165, 0.2)">
        <CardContent className="p-0">
          <img
            className="max-h-[192px] w-full  object-cover md:max-h-max"
            src={item?.imgUrl ?? "/assets/images/job.png"}
            alt={"job"}
          />
        </CardContent>

        <CardHeader>
          <p className="text-left text-[12px] text-orange md:pb-3">
            {item?.dateFrom &&
              `${format(new Date(item?.dateFrom), "dd LLL yyyy")}` +
                "-" +
                `${format(new Date(item?.dateTo), "dd LLL yyyy")}`}
          </p>
          <h3 className="text-left text-[16px] font-medium text-grey ">
            {item?.title}
          </h3>
          <p className="pt-3 text-left text-[20px] font-bold text-black ">
            {item?.company}
          </p>
          <a href="#">
            <p className="flex items-center justify-start pt-3 text-left text-sm font-medium text-accent">
              Learn more &#8594;
            </p>
          </a>
        </CardHeader>
      </Card>
    </Link>
  );
}

export default NewsCard;
