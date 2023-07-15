/* eslint-disable */
import React from "react";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Icons } from "@/components/icons";

const Section1 = ({ images }: any) => {
  return (
    <div className="flex w-full flex-col md:pt-4 ">
      <Card className="h-80">
        <CardHeader className="items-center justify-center text-center">
          <img
            src={"/assets/images/landing/services/history.svg"}
            className="w-[72px]"
          />
        </CardHeader>
        <CardContent>
          <h4 className="text-2xl font-semibold text-accent">
            History of the Business
          </h4>
          <p className="mt-4 text-sm text-grey">
            Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit.
            Utelit tellus, luctus nec ullamcorper mattis.
          </p>
          <Icons.moveRight className="mx-auto mt-6 w-7 fill-accent text-center text-accent" />
        </CardContent>
      </Card>
      <Card className="mt-12 h-80">
        <CardHeader className="items-center justify-center text-center">
          <img
            src={"/assets/images/landing/services/history.svg"}
            className="w-[72px]"
          />
        </CardHeader>
        <CardContent>
          <h4 className="text-2xl font-semibold text-accent">
            History of the Business
          </h4>
          <p className="mt-4 text-sm text-grey">
            Lorem ipsum dolor sit amet, consectetur <br /> adipiscing elit.
            Utelit tellus, luctus nec ullamcorper mattis.
          </p>
          <Icons.moveRight className="mx-auto mt-6 w-7 fill-accent text-center text-accent" />
        </CardContent>
      </Card>
    </div>
  );
};

export default Section1;
