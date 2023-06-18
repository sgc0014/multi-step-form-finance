import Row from "@/components/Row";
import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import React from "react";

function Blogs() {
  return (
    <div className="my-32">
      <div className="xs container mx-auto text-center">
        <div className="flex items-center justify-between">
          <div>
            <StyledHeader className="text-left" title="About us" />
            <StyledHeader main title="About SAAN NEPAL and Facilities" />
          </div>
          <Link href={"/news"}>
            <Button
              className="mt-16 hidden px-0 py-0 md:block"
              variant={"plain"}
            >
              Go To news
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
          <Link href={"/news/1"}>
            <Card>
              <CardHeader>
                <p className="pb-3 text-left text-sm text-orange">
                  Published Date: 19th May 2023
                </p>
                <h3 className="text-left text-xl font-medium text-black">
                  Lorem ipsum dolor sit amet, con s ectetur adipiscing{" "}
                </h3>
                <p className="pt-3 text-left text-sm text-grey">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem
                  ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum
                  dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor
                  sit amet,
                </p>
                <a href="#">
                  <p className="flex items-center justify-start pt-3 text-left text-sm font-medium text-accent">
                    Read more &#8594;
                  </p>
                </a>
              </CardHeader>
            </Card>
          </Link>
          <Link href={"/news/1"}>
            <Card>
              <CardHeader>
                <p className="pb-3 text-left text-sm text-orange">
                  Published Date: 19th May 2023
                </p>
                <h3 className="text-left text-xl font-medium text-black">
                  Lorem ipsum dolor sit amet, con s ectetur adipiscing{" "}
                </h3>
                <p className="pt-3 text-left text-sm text-grey">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem
                  ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum
                  dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor
                  sit amet,
                </p>
                <a href="#">
                  <p className="flex items-center justify-start pt-3 text-left text-sm font-medium text-accent">
                    Read more &#8594;
                  </p>
                </a>
              </CardHeader>
            </Card>
          </Link>
          <Link href={"/news/1"}>
            <Card>
              <CardHeader>
                <p className="pb-3 text-left text-sm text-orange">
                  Published Date: 19th May 2023
                </p>
                <h3 className="text-left text-xl font-medium text-black">
                  Lorem ipsum dolor sit amet, con s ectetur adipiscing{" "}
                </h3>
                <p className="pt-3 text-left text-sm text-grey">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem
                  ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum
                  dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor
                  sit amet,
                </p>
                <a href="#">
                  <p className="flex items-center justify-start pt-3 text-left text-sm font-medium text-accent">
                    Read more &#8594;
                  </p>
                </a>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Blogs;
