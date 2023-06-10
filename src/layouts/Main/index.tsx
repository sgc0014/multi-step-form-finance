import React from "react";
import Head from "next/head";

import Navbar from "./Navbar";
import Footer from "./Footer1";

const Main = ({ children }: any) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>

      <Footer />
    </>
  );
};

export default Main;
