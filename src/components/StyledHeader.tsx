import React from "react";

function StyledHeader({
  title,
  doubleLine = false,
  plain = false,
}: {
  title: string;
  doubleLine?: boolean;
  plain?: boolean;
}) {
  return plain ? (
    <div className="flex items-center gap-4">
      <h5 className="text-3xl font-bold  ">{title ?? ""}</h5>
    </div>
  ) : (
    <div className="flex items-center gap-4">
      <div className="h-[1px] w-[50px] bg-accent " />{" "}
      <h5 className="text-sm uppercase  text-accent">{title ?? ""}</h5>
      {doubleLine && <div className="h-[1px] w-[50px] bg-accent " />}
    </div>
  );
}

export default StyledHeader;
