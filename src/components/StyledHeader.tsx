import React from "react";

function StyledHeader({
  title,
  doubleLine = false,
}: {
  title: string;
  doubleLine?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-[1px] w-[50px] bg-accent " />{" "}
      <h5 className="text-lg text-accent">{title ?? ""}</h5>
      {doubleLine && <div className="h-[1px] w-[50px] bg-accent " />}
    </div>
  );
}

export default StyledHeader;
