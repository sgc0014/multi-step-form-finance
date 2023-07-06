import Row from "@/components/Row";
import { Card } from "@/components/ui/card";

function index() {
  return (
    <div>
      <div className="xs container   w-full">
        <div className="">
          <Row
            title={"Our Clients"}
            content="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, Lorem ipsum do"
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
