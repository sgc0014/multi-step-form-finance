import React from "react";

function CountInfo() {
  return (
    <div className="mx-auto my-36  max-w-[1070px]  bg-accent py-10 md:py-14 ">
      <div className="grid w-full   grid-cols-2 gap-10 rounded-sm px-12  md:grid-cols-4">
        <div className="flex h-full w-full flex-col  items-center text-center ">
          <h2 className="text-[44px] font-bold text-white">15+</h2>
          <p className="pt-5 font-medium text-white">Years of experience</p>
        </div>
        <div className="flex h-full w-full flex-col items-center text-center">
          <h2 className="text-[44px] font-bold text-white">300+</h2>
          <p className="pt-5 font-medium text-white">Clients worldwide</p>
        </div>
        <div className="flex h-full w-full flex-col items-center text-center">
          <h2 className="text-[44px] font-bold text-white">50+</h2>
          <p className="pt-5 font-medium text-white">Employees</p>
        </div>
        <div className="flex h-full w-full flex-col items-center text-center">
          <h2 className="text-[44px] font-bold text-white">1000+</h2>
          <p className="pt-5 font-medium text-white">
            Candidates placed in a job
          </p>
        </div>
      </div>
    </div>
  );
}

export default CountInfo;
