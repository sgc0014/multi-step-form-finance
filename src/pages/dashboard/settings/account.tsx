import { type NextPage } from "next";

import Layout from "@/layouts/DashboardMain/SettingsLayout";
import AccountView from "@/views/Manage/Settings/account";

const SettingsPage: NextPage = () => {
  return (
    <Layout>
      <AccountView />
    </Layout>
  );
};

export default SettingsPage;
