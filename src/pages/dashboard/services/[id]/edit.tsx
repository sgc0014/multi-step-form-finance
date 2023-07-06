import React from "react";
import { GetServerSidePropsContext } from "next";
import { getServerSession } from "next-auth";
import { useRouter } from "next/router";

import { api } from "@/utils/api";

import { authOptions } from "@/server/auth";

import DashboardLayout from "@/layouts/Dashboard";
import EditForm from "@/components/functions/Services/edit";

const ServiceEditPage = () => {
  const router = useRouter();

  const {
    data: serviceData,
    isLoading,
    error,
  } = api.service.findbyId.useQuery({ id: router.query.id as string });

  console.log("Service Data", serviceData);

  return (
    <DashboardLayout>
      {isLoading ? <p>Loading...</p> : <EditForm {...serviceData} />}
    </DashboardLayout>
  );
};

export default ServiceEditPage;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session = await getServerSession(context.req, context.res, authOptions);

  if (!session) {
    return { redirect: { destination: "/auth/signin" } };
  }

  return {
    props: {},
  };
}
