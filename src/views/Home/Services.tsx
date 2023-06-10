import StyledHeader from "@/components/StyledHeader";

function Services() {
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
    <div className="container my-12 w-full text-center">
      <div className="flex flex-col items-center gap-2">
        <StyledHeader title={"Best Services"} doubleLine />
        <StyledHeader plain title={"Services"} />
      </div>
      <div className="grid grid-cols-3">
        {list &&
          list.map((el, i) => (
            <div
              key={i}
              className={`mt-7 px-7 py-8 text-left ${
                !(i % 2) ? "bg-styledRed" : "white"
              } ${!(i % 2) ? "text-white" : "black"}`}
            >
              <h4 className="mb-5 text-lg font-bold">{el?.title}</h4>
              <p className="">{el?.content}</p>
              <div className=" mt-10 flex items-center justify-between align-middle">
                <div
                  className={` h-[35px] w-[35px] rounded-[50%] ${
                    !(i % 2) ? "bg-white" : "bg-altGrey1"
                  }`}
                ></div>
                <p
                  className={`text-4xl text-altGrey
                
                ${!(i % 2) ? " opacity-25" : ""}
                `}
                >
                  {i + 1}
                </p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Services;
