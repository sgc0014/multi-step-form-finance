import React from "react";

import Navbar from "./Navbar";
import Footer from "./Footer1";

const Main = ({ children, home = false }: any) => {
  return (
    <>
      <Navbar />
      <main className={!home ? `mt-24` : ""}>{children}</main>

      <Footer />
    </>
  );
};

export default Main;
