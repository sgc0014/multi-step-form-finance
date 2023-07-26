import type { ReactElement } from "react";

import NestedLayout from "@/layouts/DashboardMain/setting-layout";
import Services from "@/views/Manage/News";

import type { NextPageWithLayout } from "@/pages/_app";
import { api } from "@/utils/api";

const SettingsPage: NextPageWithLayout = () => {
  const { data, isLoading, error } = api.news.list.useQuery({
    limit: 10,
  });

  return <Services />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page: ReactElement) {
  return <NestedLayout>{page}</NestedLayout>;
};
