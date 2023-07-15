import StyledHeader from "@/components/StyledHeader";

function Documents() {
  const header = [
    {
      id: "country",
      label: "Country",
    },
    {
      id: "demand",
      label: "Demand Letter",
    },
    {
      id: "employee",
      label: "Employment Contract",
    },
    {
      id: "power",
      label: "Power of Attorney",
    },
    {
      id: "agreement",
      label: "Agreement Paper",
    },
    {
      id: "guarantee",
      label: "Guarantee Letter",
    },
  ];
  const data = [
    {
      country: "Qatar",
      img: "/assets/images/landing/country/qatar.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "UAE",
      img: "/assets/images/landing/country/uae.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Bahrain",
      img: "/assets/images/landing/country/bahrain.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Singapore",
      img: "/assets/images/landing/country/singapore.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Cyprus",
      img: "/assets/images/landing/country/cyprus.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Saudi Arabia",
      img: "/assets/images/landing/country/saudi.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Oman",
      img: "/assets/images/landing/country/oman.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Kuwait",
      img: "/assets/images/landing/country/kuwait.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Romania",
      img: "/assets/images/landing/country/romania.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
    {
      country: "Macau",
      img: "/assets/images/landing/country/macau.png",
      demand: true,
      employee: true,
      power: true,
      agreement: true,
      guarantee: true,
    },
  ];
  return (
    <div className="container my-14 flex w-full flex-col text-center">
      <StyledHeader main title={"Document Required"} />
      <p className="mb-8 text-xl font-medium leading-8 text-grey">
        Cum sociis natoque penatibus et magnis dis parturient montes, nascetur
        ridiculus mus. Cras justo odio, dapibus ac facilisis in, egestas eget
        quam. Praesent commodo cursus magna, vel scelerisque nisl consectetur
        et.
      </p>
      <div className="mt-24 w-full">
        <table className="w-full table-auto">
          <thead>
            <tr>
              {header.map((el) => (
                <th key={el.id} className="text-xl font-normal">
                  {el?.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((el) => (
              <tr className="pt-4" key={el.country}>
                <td className="border-b-2 border-t-2 border-altGrey2 pb-2 pt-2   ">
                  <div className="flex items-center gap-4">
                    <img src={el?.img} />
                    <p className="text-xl text-altBlack1"> {el?.country}</p>
                  </div>
                </td>
                <td className=" border-b-2 border-t-2 border-altGrey2 pb-2 pt-2 ">
                  <div className="flex items-center justify-center gap-4">
                    {el?.demand && <img src={"/assets/images/check.svg"} />}
                  </div>
                </td>
                <td className=" ob-p border-b-2 border-t-2 border-altGrey2 pt-2 ">
                  <div className="flex items-center justify-center gap-4">
                    {el?.employee && <img src={"/assets/images/check.svg"} />}
                  </div>
                </td>
                <td className=" border-b-2 border-t-2 border-altGrey2 pb-2 pt-2 ">
                  <div className="flex items-center justify-center gap-4">
                    {el?.power && <img src={"/assets/images/check.svg"} />}
                  </div>
                </td>
                <td className=" border-b-2 border-t-2 border-altGrey2 pb-2 pt-2 ">
                  <div className="flex items-center justify-center gap-4">
                    {el?.agreement && <img src={"/assets/images/check.svg"} />}
                  </div>
                </td>
                <td className=" ob-p border-b-2 border-t-2 border-altGrey2 pt-2 ">
                  <div className="flex items-center justify-center gap-4">
                    {el?.guarantee && <img src={"/assets/images/check.svg"} />}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Documents;
