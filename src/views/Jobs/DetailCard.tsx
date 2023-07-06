import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import React from "react";

function DetailCard() {
  return (
    <Card className="w-full">
      <CardContent className="w-full p-0 ">
        <img
          className="h-[505px] w-full object-cover"
          src={"/assets/images/job.png"}
          alt={"job"}
        />
      </CardContent>

      <CardHeader>
        <div className="flex items-center justify-between">
          <p className="pb-3 text-left text-sm text-orange">
            19th May 2023 - 20th May 2023
          </p>
          <Button className="w-36" variant={"accentDefault"} size={"default"}>
            Contact Us
          </Button>
        </div>
        <div className="flex items-end justify-between">
          <div className="max-w-sm">
            <div className="grid grid-cols-2 gap-44">
              <p className="text-sm">Company</p>
              <p className="text-sm">N/A</p>
            </div>
            <div className="grid grid-cols-2 gap-44">
              <p className="text-sm">Category</p>
              <p className="text-sm">N/A</p>
            </div>
            <div className="grid grid-cols-2 gap-44">
              <p className="text-sm">Min. Qualification</p>
              <p className="text-sm">N/A</p>
            </div>
            <div className="grid grid-cols-2 gap-44">
              <p className="text-sm">Salary</p>
              <p className="text-sm">N/A</p>
            </div>
            <div className="grid grid-cols-2 gap-44">
              <p className="text-sm">Place</p>
              <p className="text-sm">N/A</p>
            </div>
            <div className="grid grid-cols-2 gap-44">
              <p className="text-sm">Required Number</p>
              <p className="text-sm">N/A</p>
            </div>
          </div>
          <div>
            <div className="mb-5 flex items-center gap-3 md:mb-0">
              <p className="text-xl">Share on</p>

              <img src={"/assets/images/landing/fb.svg"} />
              <img src={"/assets/images/landing/twitter.svg"} />
              <img src={"/assets/images/landing/insta.svg"} />
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}

export default DetailCard;
