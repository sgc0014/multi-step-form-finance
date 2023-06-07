import { type NextPage } from "next";

import Layout from "@/layouts/DashboardMain/SettingsLayout";
import DisplayView from "@/views/Manage/Settings/display";

const SettingsPage: NextPage = () => {
  return (
    <Layout>
      <DisplayView />
    </Layout>
  );
};

export default SettingsPage;
