import { type NextPage } from "next";

import Layout from "@/layouts/DashboardMain/SettingsLayout";
import NotificationsView from "@/views/Manage/Settings/notifications";

const SettingsPage: NextPage = () => {
  return (
    <Layout>
      <NotificationsView />
    </Layout>
  );
};

export default SettingsPage;
