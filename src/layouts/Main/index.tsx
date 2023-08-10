import React from "react";

import Navbar from "./Navbar";
import Footer from "./Footer1";

const Main = ({ children, home = false }: any) => {
  return (
    <div className="bg-[#fff]">
      <Navbar />
      <main className={!home ? `mt-24` : "" }>{children}</main>

      <Footer />
    </div>
  );
};

export default Main;
