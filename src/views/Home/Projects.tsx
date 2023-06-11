import StyledHeader from "@/components/StyledHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function Projects() {
  const list = [
    {
      title: "Lorem ipsum dolor sit siput",
      content:
        "Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa ",
    },
    {
      title: "Lorem ipsum dolor sit siput",
      content:
        "Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa ",
    },
    {
      title: "Lorem ipsum dolor sit siput",
      content:
        "Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa ",
    },
  ];
  return (
    <div className="container my-12 w-full  bg-[#F8F4F3] pb-12 pt-28 text-center">
      <div className="flex flex-col items-center gap-2">
        <StyledHeader title={"Best Works"} doubleLine />
        <StyledHeader  title={"Project"} />
      </div>
      <div className="grid grid-cols-3 gap-7">
        {list &&
          list.map((el, i) => (
            <Card
              key={i}
              className={`mt-7 h-[350px] bg-[url('/assets/images/products/product.png')]  bg-cover text-left `}
            >
              <div className="justify-left flex h-full  w-full items-end backdrop-brightness-50">
                <div className="pb-8 pl-7">
                  <h5 className="  text-lg text-white">
                    Lorem ipsum dolor sit amet
                  </h5>
                  <p className="mt-1 text-[15px] text-white">
                    See project <span> &rarr;</span>
                  </p>
                </div>
              </div>
            </Card>
          ))}
      </div>
    </div>
  );
}

export default Projects;
