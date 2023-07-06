import type { ReactElement } from "react";

import NestedLayout from "@/layouts/DashboardMain/main-layout";
import Services from "@/views/Manage/Services/add";

import type { NextPageWithLayout } from "@/pages/_app";

const SettingsPage: NextPageWithLayout = () => {
  return <Services />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page: ReactElement) {
  return <NestedLayout>{page}</NestedLayout>;
};
