import type { ReactElement } from "react";

import Layout from "@/layouts/DashboardMain/main-layout";
import NestedLayout from "@/layouts/DashboardMain/setting-layout";
import DisplayView from "@/views/Manage/Settings/display";

import type { NextPageWithLayout } from "@/pages/_app";

const SettingsPage: NextPageWithLayout = () => {
  return <DisplayView />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page: ReactElement) {
  return (
    <Layout>
      <NestedLayout>{page}</NestedLayout>
    </Layout>
  );
};
