import type { ReactElement } from "react";

import NestedLayout from "@/layouts/DashboardMain/setting-layout";

import Services from "@/views/Manage/Certificates/add";

import type { NextPageWithLayout } from "@/pages/_app";
import { getServerSession } from "next-auth";
import { GetServerSidePropsContext } from "next";
import { authOptions } from "@/server/auth";


const SettingsPage: NextPageWithLayout = () => {
  return <Services />;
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