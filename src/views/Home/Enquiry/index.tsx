import StyledHeader from "@/components/StyledHeader";

function Enquiry() {
  return (
    <div className="my-24 md:my-32">
      <div className="xs container  md:text-center">
        <div className="flex flex-col items-center md:flex-row">
          <div className="container md:w-1/2">
            <StyledHeader className="md:leading-[5px]" title="Contact us" />
            <StyledHeader
              className="text-left font-normal"
              main
              title="Lorem ipsum dolor sit amet consectetur."
            />
            <div className="xs flex w-full flex-col justify-between  text-left md:container md:h-[500px]  md:flex-row">
              <div className=" text-left">
                <p className=" mb-4 text-left text-sm font-normal text-grey">
                  We are delighted to engage in a comprehensive discussion about
                  the requirements of your organization. If you require any
                  additional information, please feel free to contact us at your
                  convenience.
                </p>
                <div className="pt-5 md:pl-11 md:pt-12">
                  <div className="flex  items-center gap-8 md:gap-4 md:gap-7">
                    <img
                      className="h-11 w-11"
                      src={"/assets/images/landing/whatsapp.svg"}
                    />
                    <p className="text-left text-xl text-black md:text-center md:text-xl">
                      +977 01-1234567
                    </p>
                  </div>
                </div>
                <div className="pt-5 md:pl-11 md:pt-12">
                  <div className="flex  items-center gap-8 md:gap-4 md:gap-7">
                    <img
                      className="h-11 w-11"
                      src={"/assets/images/landing/mail.svg"}
                    />
                    <p className="text-left text-xl text-black md:text-center md:text-xl">
                      info@saannepal.com
                    </p>
                  </div>
                </div>
                <div className="pt-5 md:pl-11 md:pt-12">
                  <div className="flex  items-center gap-8 md:gap-4 md:gap-7">
                    <img
                      className="h-11 w-11"
                      src={"/assets/images/landing/location.svg"}
                    />
                    <p className="text-left text-xl text-black md:text-center md:text-xl">
                      Battisputali, Kathmandu, Nepal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative mt-8 min-h-[270px]  w-full md:mt-0 md:h-[601px] md:w-1/2 ">
            {/* <EnquiryForm />
             */}
            <div className="md:absolute md:bottom-0 md:left-0 md:right-[-44%] md:top-0">
              <iframe
                src="https://maps.google.com/maps?q=saan nepal&t=&z=16&ie=UTF8&iwloc=&output=embed"
                height="601"
                className="hidden w-full md:block  "
                style={{
                  border: 0,
                }}
                loading="lazy"
              ></iframe>
              <iframe
                src="https://maps.google.com/maps?q=saan nepal&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="min-h-[270px] w-full md:hidden "
                style={{
                  border: 0,
                }}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Enquiry;
