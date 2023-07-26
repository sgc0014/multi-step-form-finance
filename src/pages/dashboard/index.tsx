import type { ReactElement } from "react";

import NestedLayout from "@/layouts/DashboardMain/setting-layout";
import SettingsView from "@/views/Manage/Settings";

import type { NextPageWithLayout } from "@/pages/_app";

const SettingsPage: NextPageWithLayout = () => {
  return <SettingsView />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page: ReactElement) {
  return <NestedLayout>{page}</NestedLayout>;
};
