import type { ReactElement } from "react";

import Layout from "@/layouts/DashboardMain/main-layout";
import CustomerView from "@/views/Manage/Customer";

import type { NextPageWithLayout } from "@/pages/_app";

const DashboardPage: NextPageWithLayout = () => {
  return <CustomerView />;
};

export default DashboardPage;

DashboardPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
