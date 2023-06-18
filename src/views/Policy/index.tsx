import Row from "@/components/Row";

function index() {
  return (
    <div>
      <h1 className="mb-6 text-center text-4xl font-medium text-black">
        {"Anti-human trafficking policy" ?? ""}
      </h1>
      <div className="xs container flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="">
          <Row
            title={"Lorem ipsum dolor sit amet"}
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis."
            imgUrl={"/assets/images/code/1.png"}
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
            imgUrl={"/assets/images/code/2.png"}
          />
          <Row
            title={"Anti-human Trafficking Policy"}
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis."
            imgUrl={"/assets/images/code/3.png"}
          />
        </div>
      </div>
    </div>
  );
}

export default index;
