import StyledHeader from "@/components/StyledHeader";
import EnquiryForm from "./EnquiryForm";

function Enquiry() {
  return (
    <div className="my-32">
      <div className="xs container mx-auto text-center">
        <StyledHeader title="Contact us" />
        <StyledHeader
          className="text-center"
          main
          title="Stay Connected With Us "
        />
        <StyledHeader className="text-center" main title="For Any Reason " />
        <div className="xs container flex  h-[500px] w-full gap-16  align-middle">
          <div className=" md:w-1/2">
            <EnquiryForm />
          </div>
          <div className=" md:w-1/2">
            <p className=" mb-4 mt-20 text-left text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse consequat tempor turpis, quis egestas ligula efficitur
              et. Donec at diam at nisl consectetur.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Suspendisse consequat tempor turpis,
              quis egestas ligula efficitur et.
            </p>
            <div className="pl-11 pt-12">
              <div className="flex items-center gap-7">
                <img src={"/assets/images/landing/whatsapp.svg"} />
                <p className="text-xl text-black">+977 01-1234567</p>
              </div>
            </div>
            <div className="pl-11 pt-12">
              <div className="flex items-center gap-7">
                <img src={"/assets/images/landing/mail.svg"} />
                <p className="text-xl text-black">info@saannepal.com</p>
              </div>
            </div>
            <div className="pl-11 pt-12">
              <div className="flex items-center gap-7">
                <img src={"/assets/images/landing/location.svg"} />
                <p className="text-xl text-black">
                  +Battisputali, Kathmandu, Nepal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Enquiry;
