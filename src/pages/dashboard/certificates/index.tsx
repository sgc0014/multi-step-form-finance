/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import type { ReactElement } from "react";

import NestedLayout from "@/layouts/DashboardMain/setting-layout";
import Services from "@/views/Manage/Certificates/index";

import type { NextPageWithLayout } from "@/pages/_app";
import { api } from "@/utils/api";

const SettingsPage: NextPageWithLayout = () => {
  const {
    data: newsData,
    isLoading,
    error,
  } = api.documents.list.useQuery({
    limit: 10,
  });

  let data: any = [];

  if (newsData?.items !== undefined) {
    data = newsData?.items?.map((item) => {
      return {
        id: item.id,
        imgUrl: item.imgUrl,
        title: item.title,
        type: item.type,
      };
    });
  }
  return <Services data={data ?? []} />;
};

export default SettingsPage;

SettingsPage.getLayout = function getLayout(page: ReactElement) {
  return <NestedLayout>{page}</NestedLayout>;
};
