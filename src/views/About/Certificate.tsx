import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import React from "react";
import ImageGallery from 'react-image-gallery';

const images = [
  {
    original: 'https://picsum.photos/id/1018/1000/600/',
    thumbnail: 'https://picsum.photos/id/1018/250/150/',
  },
  {
    original: 'https://picsum.photos/id/1015/1000/600/',
    thumbnail: 'https://picsum.photos/id/1015/250/150/',
  },
  {
    original: 'https://picsum.photos/id/1019/1000/600/',
    thumbnail: 'https://picsum.photos/id/1019/250/150/',
  },
];



function Certificate() {
  return (
    <div className="my-12 pt-1">
      <h1 className="mb-10  text-center text-[40px] font-bold text-black">
        Certificates and Documents
      </h1>
      <div className="xs container flex  w-full flex-col-reverse  gap-16 align-middle md:h-[500px]  md:flex-row">
        <div className="w-full  items-center pt-12 ">
          <div>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Utelit tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit
              amet, consectetur adipiscing elit. Utelit tellus, luctus nec
              ullamcorper mattis.Lorem ipsum dolor sit amet, consectetur
              adipiscing elit. Utelit tellus, luctus nec ullamcorper mattis.
            </p>
            <p className=" mb-4 mt-4 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Utelit
              tellus, luctus nec ullamcorper mattis.Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Utelit tellus, luctus nec ullamcorper
              mattis.
            </p>
          </div>
        </div>
        <img
          className="w-full object-cover md:w-1/3"
          src={"/assets/images/presi.png"}
          alt={"hero"}
        />
      </div>
    </div>
  );
}

export default Certificate;
