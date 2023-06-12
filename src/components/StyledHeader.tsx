import React, { ReactNode } from "react";

function StyledHeader({
  title,
  doubleLine = false,
  main = false,
  className = "",
}: {
  title: string | ReactNode;
  doubleLine?: boolean;
  main?: boolean;
  className?: string;
}) {
  return !main ? (
    <h5
      className={`mb-3 md:mb-7 text-base font-semibold uppercase text-accent md:text-base md:tracking-[5px] ${className}`}
    >
      {title ?? ""}
    </h5>
  ) : (
    <h5
      className={` mb-3 md:mb-7 text-left text-2xl  font-medium uppercase li  text-black md:text-4xl ${className}`}
    >
      {title ?? ""}
    </h5>
  );
}

export default StyledHeader;
