import { type NextPage } from "next";

import Layout from "@/layouts/DashboardMain/MainLayout";
import DashboardView from "@/views/Manage/Dashboard";

const DashboardPage: NextPage = () => {
  return (
    <Layout>
      <DashboardView />
    </Layout>
  );
};

export default DashboardPage;
