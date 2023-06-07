import { type NextPage } from "next";

import Layout from "@/layouts/DashboardMain/SettingsLayout";
import AppearanceView from "@/views/Manage/Settings/appearance";

const SettingsPage: NextPage = () => {
  return (
    <Layout>
      <AppearanceView />
    </Layout>
  );
};

export default SettingsPage;
