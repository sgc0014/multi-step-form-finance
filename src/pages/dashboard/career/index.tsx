/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import type { ReactElement } from "react";

import NestedLayout from "@/layouts/DashboardMain/setting-layout";
import Services from "@/views/Manage/Career/index";

import type { NextPageWithLayout } from "@/pages/_app";
import { api } from "@/utils/api";
import { getServerSession } from "next-auth";
import { GetServerSidePropsContext } from "next";
import { authOptions } from "@/server/auth";


const SettingsPage: NextPageWithLayout = () => {
  const {
    data: newsData,
    isLoading,
    error,
  } = api.career.list.useQuery({
    limit: 10,
  });

  let data: any = [];

  if (newsData?.items !== undefined) {
    data = newsData?.items?.map((item) => {
      return {
        id: item?.id,
        imgUrl: item?.imgUrl,
        company: item?.company,
        category: item?.category,
        qualification: item?.qualification,
        salary: item?.salary,
        place: item?.place,
        noOfOpening: item?.noOfOpening,
      };
    });
  }
  return <Services data={data ?? []} />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page: ReactElement) {
  return <NestedLayout>{page}</NestedLayout>;
};


export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) {
    return { redirect: { destination: "/auth/signin" } };
  }

  return {
    props: {},
  };
}