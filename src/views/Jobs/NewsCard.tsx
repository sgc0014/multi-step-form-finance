import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import React from "react";

function NewsCard() {
  return (
    <Link href={"/jobs/1"}>
      <Card>
        <CardContent className="p-0">
          <img src={"/assets/images/job.png"} alt={"job"} />
        </CardContent>

        <CardHeader>
          <p className="pb-3 text-left text-sm text-orange">
            19th May 2023 - 20th May 2023
          </p>
          <h3 className="text-left text-base font-medium text-black">
            Vacancy title name
          </h3>
          <p className="pt-3 text-left text-3xl text-grey">Company Name</p>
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
