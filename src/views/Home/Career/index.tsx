import Row from "@/components/Row";
import StyledHeader from "@/components/StyledHeader";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import NewsCard from "@/views/Jobs/NewsCard";
import Link from "next/link";
import React from "react";

function Career() {
  return (
    <div className="my-32">
      <div className="xs container mx-auto text-center">
        <div className="flex items-center justify-between">
          <div>
            <StyledHeader main title="Careers" />
          </div>
          <Link href={"/jobs"}>
            <Button
              className="mt-16 hidden px-0 py-0 md:block"
              variant={"plain"}
            >
              View All{"->"}
            </Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-3">
          <NewsCard />
          <NewsCard />
          <NewsCard />
        </div>
      </div>
    </div>
  );
}

export default Career;
