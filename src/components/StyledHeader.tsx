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
      className={`mb-7 text-base font-semibold uppercase tracking-[5px] text-accent ${className}`}
    >
      {title ?? ""}
    </h5>
  ) : (
    <h5
      className={`mb-7 text-left  text-4xl font-medium  uppercase text-black ${className}`}
    >
      {title ?? ""}
    </h5>
  );
}

export default StyledHeader;
