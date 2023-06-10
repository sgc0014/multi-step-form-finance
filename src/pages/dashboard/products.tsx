import type { ReactElement } from "react";

import Layout from "@/layouts/DashboardMain/main-layout";
import CardsView from "@/views/Manage/Cards";

import type { NextPageWithLayout } from "@/pages/_app";

const DashboardPage: NextPageWithLayout = () => {
  return <CardsView />;
};

export default DashboardPage;

DashboardPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
