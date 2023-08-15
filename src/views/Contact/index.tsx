import StyledHeader from "@/components/StyledHeader";
import EnquiryForm from "@/components/EnquiryForm";

function Contact() {
  return (
    <div className="pt-5 md:pt-16">
      <div className="xs container mx-auto text-center">
        <div className="xs  flex w-full flex-col justify-between  text-left md:h-[500px] md:flex-row  md:gap-16">
          <div className=" text-left md:w-1/2">
            <StyledHeader title="Contact us" />
            <StyledHeader
              className="text-left font-normal md:w-[68%]"
              main
              title={<span>Stay connected with us for any reason</span>}
            />
            <p className=" mb-4 mt-4 text-left text-sm font-normal text-grey md:mt-0 md:w-[78%]">
              We are delighted to engage in a comprehensive discussion about the
              requirements of your organization. If you require any additional
              information, please feel free to contact us at your convenience or
              fill the form and we will give you a call.
            </p>
            <div className="mt-8 hidden flex-col flex-wrap items-center  justify-between gap-8 md:flex md:flex-row md:gap-0">
              <div className="">
                <div className="flex flex-col  items-center gap-4 md:gap-7">
                  <img
                    className="h-[35px]"
                    src={"/assets/images/landing/whatsapp.svg"}
                  />
                  <p className="text-left  text-black md:text-center ">
                    +977 01-1234567
                  </p>
                </div>
              </div>
              <div className="">
                <div className="flex   flex-col items-center gap-4 md:gap-7">
                  <img
                    className="h-[35px]"
                    src={"/assets/images/landing/mail.svg"}
                  />
                  <p className="text-left  text-black md:text-center ">
                    info@saannepal.com
                  </p>
                </div>
              </div>
              <div className="">
                <div className="flex w-full flex-col   items-center gap-4 text-center md:gap-7">
                  <img
                    className="h-[35px]"
                    src={"/assets/images/landing/location.svg"}
                  />
                  <p className="text-left  text-black md:text-center ">
                    Battisputali, Kathmandu, Nepal
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className=" md:w-1/2">
            <EnquiryForm />
            <div className="mt-14 flex flex-col flex-wrap items-center  justify-between gap-8 md:hidden md:flex-row md:gap-0">
              <div className="">
                <div className="flex flex-col  items-center gap-4 md:gap-7">
                  <img
                    className="h-[76px]"
                    src={"/assets/images/landing/whatsapp.svg"}
                  />
                  <p className="  text-left text-black md:text-center ">
                    +977 01-1234567
                  </p>
                </div>
              </div>
              <div className="">
                <div className="flex   flex-col items-center gap-4 md:gap-7">
                  <img
                    className="h-[76px]"
                    src={"/assets/images/landing/mail.svg"}
                  />
                  <p className="  text-left text-black md:text-center ">
                    info@saannepal.com
                  </p>
                </div>
              </div>
              <div className="">
                <div className="flex w-full flex-col   items-center gap-4 text-center md:gap-7">
                  <img
                    className="h-[76px]"
                    src={"/assets/images/landing/location.svg"}
                  />
                  <p className="  text-left text-black md:text-center ">
                    Battisputali, Kathmandu, Nepal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 w-full">
        <iframe
          src="https://maps.google.com/maps?q=saan nepal&t=&z=16&ie=UTF8&iwloc=&output=embed"
          height="582"
          className="hidden w-full md:block  "
          style={{
            border: 0,
          }}
          loading="lazy"
        ></iframe>
        <iframe
          src="https://maps.google.com/maps?q=saan nepal&t=&z=16&ie=UTF8&iwloc=&output=embed"
          height="254"
          className="mt-10 w-full md:hidden  "
          style={{
            border: 0,
          }}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
