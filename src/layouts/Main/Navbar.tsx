/* eslint-disable @typescript-eslint/restrict-template-expressions */
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";

export default function Navbar({ home = false }) {
  const router = useRouter();
  const { pathname } = router;

  const [showMenu, setShowMenu] = useState<boolean>(false);

  const togglemenu = () => {
    setShowMenu((prev) => !prev);
  };

  const [top, setTop] = useState(true);

  useEffect(() => {
    const scrollHandler = () => {
      window.pageYOffset > 10 ? setTop(false) : setTop(true);
    };
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, [top]);

  const routes = [
    {
      name: "Home",
      href: "/",
      isIncluded: false,
    },
    {
      name: "About Us",
      href: "/about",
      isIncluded: true,
      popover: true,
    },
    {
      name: "Services ",
      href: "/services",
      isIncluded: true,
    },
    {
      name: "Our Strength",
      href: "/strength",
      isIncluded: true,
    },

    {
      name: "Careers",
      href: "/jobs",
      isIncluded: true,
    },
    {
      name: "News and Updates",
      href: "/news",
      isIncluded: true,
    },
    {
      name: "Contact Us",
      href: "/contact",
      isIncluded: true,
    },
  ];

  const aboutRoutes = [
    {
      name: "Who we are",
      href: "/about#who",
    },
    {
      name: "Message from Chairman",
      href: "/about#message",
      isIncluded: true,
      popover: true,
    },
    {
      name: "Legal Document ",
      href: "/certificates",
      isIncluded: true,
    },
    {
      name: "Document required",
      href: "/documents",
      isIncluded: true,
    },

    {
      name: "Careers",
      href: "/jobs",
      isIncluded: true,
    },
    {
      name: "Workforce",
      href: "/workforce",
      isIncluded: true,
    },
    {
      name: "Clients",
      href: "/clients",
      isIncluded: true,
    },
  ];

  const [open, setOpen] = useState(false);

  const handleMouseEnter = () => {
    setOpen(true);
  };

  const handleMouseLeave = () => {
    setOpen(false);
  };

  return (
    <header className={`fixed top-0 z-10 w-full shadow-lg`}>
      <nav className={` bg-white px-4 py-2.5 lg:px-6`}>
        <div className="mx-auto flex max-w-screen-xl flex-wrap items-center justify-between md:container">
          <Link href="/" className="flex items-center">
            <img
              src="/assets/images/logo.svg"
              className="h-19 mr-3 md:h-16"
              alt="DMR Logo"
            />
          </Link>
          <div className="flex items-center lg:order-2 lg:hidden">
            {/* <Link
              href="/auth/signin"
              className="mr-2 rounded-lg px-5 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-gray-300"
            >
              Log in
            </Link> */}

            <button
              onClick={togglemenu}
              data-collapse-toggle="mobile-menu-2"
              type="button"
              className="ml-1 ml-2 inline-flex items-center rounded-lg p-2 text-sm  hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 lg:hidden"
              aria-controls="mobile-menu-2"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
              {/* <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clip-rule="evenodd"
                ></path>
              </svg> */}
              <svg
                className="hidden h-6 w-6"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </button>
          </div>
          <div
            className={`${
              showMenu ? "h-[237px] overflow-auto " : "h-0 overflow-hidden "
            }lg:h-auto md:auto w-full items-center justify-between  transition-all ease-in lg:order-1 lg:flex lg:w-auto`}
            id="mobile-menu-2"
          >
            <ul className="mt-4 flex flex-col font-medium lg:mt-0 lg:flex-row lg:space-x-8">
              {routes.map((route) => {
                const active =
                  pathname === route.href ||
                  (route.isIncluded && pathname.includes(route.href));
                return route?.popover ? (
                  <div>
                    <Accordion
                      type="single"
                      collapsible
                      className="w-full sm:hidden"
                    >
                      <AccordionItem value="item-1">
                        <AccordionTrigger>
                          <li
                            className={` w-full text-sm font-medium text-black 
                          ${
                            active
                              ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4  underline underline-offset-8 ease-in lg:bg-transparent lg:p-0"
                              : "block border-b border-gray-100 py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                          }`}
                            key={route.name}
                          >
                            {route.name}
                          </li>
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="">
                            {aboutRoutes.map((el) => (
                              <Link
                                key={el.name}
                                href={el?.href}
                                className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4   ease-in lg:bg-transparent lg:p-0"
                            : "block border-b  py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                              >
                                <li
                                  className={` w-full text-sm font-medium text-black 
                            ${
                              active
                                ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4  underline underline-offset-8 ease-in lg:bg-transparent lg:p-0"
                                : "block border-b border-gray-100 py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                            }`}
                                >
                                  {"-"} {el.name}
                                </li>
                              </Link>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="hidden sm:block"
                      >
                        {" "}
                        <li
                          className={` w-full text-sm font-medium text-black 
                          ${
                            active
                              ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4  underline underline-offset-8 ease-in lg:bg-transparent lg:p-0"
                              : "block border-b border-gray-100 py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                          }`}
                          key={route.name}
                        >
                          {route.name}
                        </li>
                      </PopoverTrigger>

                      <PopoverContent
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        className="w-[40vw]"
                      >
                        <div className="min-h-28 flex  py-4">
                          <div className="flex w-[40%] flex-col gap-4 border-r-[1px] border-altGrey3  ">
                            <Link
                              href={"/about#who"}
                              className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4   ease-in lg:bg-transparent lg:p-0"
                            : "block border-b  py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                              aria-current="page"
                            >
                              Who we are
                            </Link>
                            <Link
                              href={"/about#message"}
                              className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4   ease-in lg:bg-transparent lg:p-0"
                            : "block border-b  py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                              aria-current="page"
                            >
                              Message from Chairman
                            </Link>
                          </div>
                          <div className="flex w-[60%] flex-col gap-4  pl-9 pr-3 ">
                            <Link
                              href={"/certificates"}
                              className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4   ease-in lg:bg-transparent lg:p-0"
                            : "block border-b  py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                              aria-current="page"
                            >
                              Legal Document
                            </Link>
                            <Link
                              href={"/documents"}
                              className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4   ease-in lg:bg-transparent lg:p-0"
                            : "block border-b  py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                              aria-current="page"
                            >
                              Document required
                            </Link>
                            <Link
                              href={"/workforce"}
                              className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4   ease-in lg:bg-transparent lg:p-0"
                            : "block border-b  py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                              aria-current="page"
                            >
                              Workforce
                            </Link>
                            <Link
                              href={"/clients"}
                              className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4   ease-in lg:bg-transparent lg:p-0"
                            : "block border-b  py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                              aria-current="page"
                            >
                              Clients
                            </Link>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                ) : (
                  <li key={route.name}>
                    <Link
                      href={route.href}
                      className={`text-sm font-medium text-black
                        ${
                          active
                            ? "decoration-accentPrimary  block rounded py-2 pl-3  pr-4  underline underline-offset-8 ease-in lg:bg-transparent lg:p-0"
                            : "block border-b border-gray-100 py-2 pl-3  pr-4 lg:border-0 lg:p-0 lg:hover:bg-transparent"
                        }`}
                      aria-current="page"
                    >
                      {route.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
