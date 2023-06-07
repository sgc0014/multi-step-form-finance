import { type NextPage } from "next";

import Layout from "@/layouts/DashboardMain/SettingsLayout";
import SettingsView from "@/views/Manage/Settings";

const SettingsPage: NextPage = () => {
  return (
    <Layout>
      <SettingsView />
    </Layout>
  );
};

export default SettingsPage;
