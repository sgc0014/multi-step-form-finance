/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */

import { Card, CardContent } from "@/components/ui/card";

function index({ data }: any) {
  const list = [
    {
      label: "Hotel Personnel",
      icon: "/assets/images/security.svg",
    },
    {
      label: "Hospital",
      icon: "/assets/images/security.svg",
    },
    {
      label: "Securiy Guard",
      icon: "/assets/images/security.svg",
    },
    {
      label: "Skilled / Unskilled Labour",
      icon: "/assets/images/security.svg",
    },
    {
      label: "Driver / Operator",
      icon: "/assets/images/security.svg",
    },
    {
      label: "Super Market",
      icon: "/assets/images/security.svg",
    },
    {
      label: "Carpentry & Mason Works",
      icon: "/assets/images/security.svg",
    },
  ];
  return (
    <div>
      <h1 className="mb-4 mt-32 text-center text-[48px] font-bold text-black">
        Workforce Categories
      </h1>
      <p className="mx-auto mb-20 max-w-3xl text-center text-base leading-8 text-grey">
        We offer a diverse range of workforce categories to cater to the
        specific needs of our clients. Whether you require skilled
        professionals, technical experts, or entry-level personnel, we have you
        covered. Our comprehensive workforce categories include:
      </p>
      <div className="xs container mt-6 flex  w-full flex-col-reverse  gap-16 align-middle md:flex-row">
        <div className="grid w-full grid-cols-2  gap-10">
          <Card className="w-[373px]">
            <CardContent className="px-0 pt-9">
              <ul>
                {list &&
                  list.map((data) => (
                    <li
                      key={data?.label}
                      className="group flex items-center gap-10 px-6 py-3 hover:bg-[#0C4DA2B2]"
                    >
                      <img src={data?.icon} className="h-[40px] w-[40px]" />
                      <p className="text-xl group-hover:font-bold group-hover:text-white">
                        {data?.label}
                      </p>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default index;
