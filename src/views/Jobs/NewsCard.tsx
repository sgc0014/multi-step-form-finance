import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import React from "react";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function NewsCard({ item }: any) {
  return (
    <Link href={"/jobs/1"}>
      <Card className="shadow-[0px_8px_24px_rgba(149, 157, 165, 0.2)">
        <CardContent className="p-0">
          <img
            className="max-h-[192px] w-full  object-cover md:max-h-max"
            src={"/assets/images/job.png"}
            alt={"job"}
          />
        </CardContent>

        <CardHeader>
          <p className="text-left text-[12px] text-orange md:pb-3">
            19th May 2023 - 20th May 20231
          </p>
          <h3 className="text-left text-[14px] font-medium text-grey ">
            Vacancy title name
          </h3>
          <p className="pt-3 text-left text-[19px] font-bold text-black ">
            Company Name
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
