/* eslint-disable react/no-unescaped-entities */
import Row from "@/components/Row";
import { Card } from "@/components/ui/card";

function index() {
  return (
    <div>
      <div className="xs container   w-full">
        <div className="">
          <Row
            title={"Our Clients"}
            content={
              <span>
                Unlocking Global Workforce Solutions: SAAN Nepal's Extensive
                Network and Specialized Expertise Delivering Top Talent to
                Varied Industries.
                <br />
                <span className="pt-6 block">
                  SAAN Nepal has established a robust and expansive network of
                  international clients, spanning various industries, including
                  construction, hospitality, manufacturing, production,
                  security, engineering, IT, sales, and administration. As a
                  trusted recruitment agency, we are dedicated to delivering
                  superior services by meticulously identifying and supplying
                  highly skilled and semi-skilled personnel who perfectly align
                  with the specific needs and preferences of our clients. With
                  unwavering commitment and expertise, our focused efforts are
                  directed towards ensuring successful placements of exceptional
                  candidates to meet the demands of overseas markets.
                </span>
                <br />
                <span>
                  Trusted by over 300+ clients: We bring solutions to make life
                  easier to our clients.
                </span>
              </span>
            }
            imgUrl={"/assets/images/client.png"}
          />
        </div>
        <div className="mb-20 mt-20 flex items-center justify-around ">
          <Card className="flex h-32 w-52 items-center justify-center p-6 text-center">
            <img src="/assets/images/client1.png" className=" object-cover" />
          </Card>
          <Card className="flex h-32  w-52 items-center justify-center p-6 text-center">
            <img src="/assets/images/client2.png" className=" object-cover" />
          </Card>
          <Card className="flex h-32 w-52 items-center justify-center p-6 text-center">
            <img src="/assets/images/client1.png" className=" object-cover" />
          </Card>
          <Card className="flex h-32  w-52 items-center justify-center p-6 text-center">
            <img src="/assets/images/client2.png" className=" object-cover" />
          </Card>
          <Card className="flex h-32 w-52 items-center justify-center p-6 text-center">
            <img src="/assets/images/client1.png" className=" object-cover" />
          </Card>
          <Card className="flex h-32  w-52 items-center justify-center p-6 text-center">
            <img src="/assets/images/client2.png" className=" object-cover" />
          </Card>
        </div>
      </div>
    </div>
  );
}

export default index;
