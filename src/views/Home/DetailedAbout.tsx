import Row from "@/components/Row";
import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";

function DetailedAbout() {
  return (
    <div className="my-32">
      <div className="xs container mx-auto text-center">
        <StyledHeader title="About us" />
        <StyledHeader
          className="text-center"
          main
          title="About SAAN NEPAL and Facilities"
        />
        <div className="">
          <Row
            title={"Code Of Conduct"}
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis."
            imgUrl={"/assets/images/landing/code.png"}
            link={'/code'}
          />
          <Row
            reverse
            title={"Anti-human Trafficking Policy"}
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis."
            imgUrl={"/assets/images/landing/code.png"}
            link={'/policy'}

          />
          <Row
            title={"Recruitment process"}
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis."
            imgUrl={"/assets/images/landing/code.png"}
            link={'/process'}

          />
          <Row
            reverse
            title={"Transparency"}
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis."
            imgUrl={"/assets/images/landing/code.png"}
            link={'/transparency'}

          />
        </div>
        {/* <Button className="mt-16 px-0 py-0" variant={"plain"}>
          Go To About Us
        </Button> */}
      </div>
    </div>
  );
}

export default DetailedAbout;
