import StyledHeader from "@/components/StyledHeader";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function Products() {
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
    {
      title: "Lorem ipsum dolor sit siput",
      content:
        "Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa Lorem ipsum dolor sit amet dolor sit bdsa ",
    },
  ];
  return (
    <div className="container my-12 w-full  bg-[#F8F4F3] pb-12 pt-28 text-center">
      <div className="flex flex-col items-center gap-2">
        <StyledHeader title={"Best Product"} doubleLine />
        <StyledHeader plain title={"Products"} />
      </div>
      <div className="grid grid-cols-4 gap-7">
        {list &&
          list.map((el, i) => (
            <Card key={i} className={`mt-7 text-left `}>
              <CardHeader className="px-0 py-0">
                <img
                  src={"/assets/images/products/product.png"}
                  alt={"product"}
                  className="max-h-[180px] object-cover"
                />
              </CardHeader>
              <CardContent className="h-48">
                <CardTitle className="my-5 text-lg font-bold text-darkFont ">
                  {el?.title}
                </CardTitle>
                <CardDescription className="text-black">
                  {el?.content}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
}

export default Products;
