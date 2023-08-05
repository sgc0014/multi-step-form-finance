import React from "react";

function CountInfo() {
  return (
    <div className="mx-auto  my-14  max-w-[1070px] bg-accent ">
      <div className="flex h-[181px] w-full items-center justify-between rounded-sm  px-12">
        <div className="flex  flex-col items-center ">
          <h2 className="text-[44px] font-bold text-white">15+</h2>
          <p className="pt-5 font-medium text-white">years of experience</p>
        </div>
        <div className="flex flex-col items-center">
          <h2 className="text-[44px] font-bold text-white">300+</h2>
          <p className="pt-5 font-medium text-white">clients worldwide</p>
        </div>
        <div className="flex flex-col items-center">
          <h2 className="text-[44px] font-bold text-white">50+</h2>
          <p className="pt-5 font-medium text-white">employees</p>
        </div>
        <div className="flex flex-col items-center">
          <h2 className="text-[44px] font-bold text-white">1000+</h2>
          <p className="pt-5 font-medium text-white">
            candidates placed in a job
          </p>
        </div>
      </div>
    </div>
  );
}

export default CountInfo;
