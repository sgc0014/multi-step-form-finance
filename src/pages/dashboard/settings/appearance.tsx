import type { ReactElement } from "react";

import Layout from "@/layouts/DashboardMain/main-layout";
import NestedLayout from "@/layouts/DashboardMain/setting-layout";
import AppearanceView from "@/views/Manage/Settings/appearance";

import type { NextPageWithLayout } from "@/pages/_app";

const SettingsPage: NextPageWithLayout = () => {
  return <AppearanceView />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page: ReactElement) {
  return (
    <Layout>
      <NestedLayout>{page}</NestedLayout>
    </Layout>
  );
};
