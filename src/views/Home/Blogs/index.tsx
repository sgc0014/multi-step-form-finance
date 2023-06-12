import Row from "@/components/Row";
import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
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
          <Button className="mt-16 px-0 py-0" variant={"plain"}>
            Go To news
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-9 mt-16">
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
                <p className="pt-3 flex items-center justify-start text-left text-sm font-medium text-accent">
                  Read more &#8594;
                </p>
              </a>
            </CardHeader>
          </Card>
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
                <p className="pt-3 flex items-center justify-start text-left text-sm font-medium text-accent">
                  Read more &#8594;
                </p>
              </a>
            </CardHeader>
          </Card>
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
                <p className="pt-3 flex items-center justify-start text-left text-sm font-medium text-accent">
                  Read more &#8594;
                </p>
              </a>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Blogs;
