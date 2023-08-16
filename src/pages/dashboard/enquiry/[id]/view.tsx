/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import type { ReactElement } from "react";

import NestedLayout from "@/layouts/DashboardMain/setting-layout";
import Services from "@/views/Manage/Enquiry/view";

import type { NextPageWithLayout } from "@/pages/_app";
import { useRouter } from "next/router";
import { api } from "@/utils/api";
import { getServerSession } from "next-auth";
import { GetServerSidePropsContext } from "next";
import { authOptions } from "@/server/auth";



const SettingsPage: NextPageWithLayout = () => {
  const router = useRouter();

  const { data, isLoading, error } = api.enquiry.findbyId.useQuery({
    id: router.query.id as string,
  });

  return data && <Services careerData={data} />;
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