import type { ReactElement } from "react";

import Layout from "@/layouts/DashboardMain/main-layout";
import DashboardView from "@/views/Manage/Dashboard";

import type { NextPageWithLayout } from "@/pages/_app";

const DashboardPage: NextPageWithLayout = () => {
  return <DashboardView />;
};

export default DashboardPage;

DashboardPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
