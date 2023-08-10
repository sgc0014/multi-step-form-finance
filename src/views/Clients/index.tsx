/* eslint-disable react/no-unescaped-entities */
import Row from "@/components/Row";
import { Card } from "@/components/ui/card";
import Testimonials from "@/components/Testimonials";
import Clients from "@/components/Clients";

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
                <span className="block pt-6">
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
        <div className="mt-20  ">
          <Clients />
        </div>
      </div>
    </div>
  );
}

export default index;
