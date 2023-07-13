import StyledHeader from "@/components/StyledHeader";
import EnquiryForm from "@/components/EnquiryForm";

function Contact() {
  return (
    <div className="my-32">
      <div className="xs container mx-auto text-center">
        <div className="xs container flex w-full flex-col  justify-between text-left md:h-[500px]  md:flex-row">
          <div className=" text-left md:w-1/2">
            <StyledHeader className="leading-[5px]" title="Contact us" />
            <StyledHeader
              className="text-left font-normal"
              main
              title="Lorem ipsum dolor sit amet consectetur."
            />
            <p className=" mb-4 text-left text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse consequat tempor turpis, quis egestas ligula efficitur
              et. Donec at diam at nisl consectetur.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Suspendisse consequat tempor turpis,
              quis egestas ligula efficitur et.
            </p>
            <div className="pt-5 md:pl-11 md:pt-12">
              <div className="flex  items-center gap-4 md:gap-7">
                <img src={"/assets/images/landing/whatsapp.svg"} />
                <p className="text-left text-xl text-black md:text-center md:text-xl">
                  +977 01-1234567
                </p>
              </div>
            </div>
            <div className="pt-5 md:pl-11 md:pt-12">
              <div className="flex  items-center gap-4 md:gap-7">
                <img src={"/assets/images/landing/mail.svg"} />
                <p className="text-left text-xl text-black md:text-center md:text-xl">
                  info@saannepal.com
                </p>
              </div>
            </div>
            <div className="pt-5 md:pl-11 md:pt-12">
              <div className="flex  items-center gap-4 md:gap-7">
                <img src={"/assets/images/landing/location.svg"} />
                <p className="text-left text-xl text-black md:text-center md:text-xl">
                  Battisputali, Kathmandu, Nepal
                </p>
              </div>
            </div>
          </div>
          <div className=" md:w-1/2">
            <EnquiryForm />
          </div>
        </div>
        <div className="w-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3534.826138913839!2d85.57834087629372!3d27.62990082890158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb084846d2c98f%3A0xe2e4f867c495d31a!2sDhulikhel%20Mountain%20Resort!5e0!3m2!1sen!2snp!4v1682228892313!5m2!1sen!2snp"
            height="450"
            className="w-full  md:w-[550px] lg:w-[900px]"
            style={{
              border: 0,
            }}
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;
