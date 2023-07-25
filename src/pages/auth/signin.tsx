/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/no-misused-promises */
import React, { useCallback } from "react";
import { GetServerSidePropsContext, NextPage } from "next";
import { useRouter } from "next/router";
import { getServerSession } from "next-auth";
import { signIn } from "next-auth/react";
import type { SignInErrorTypes } from "next-auth/core/pages/signin";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  SignInWithEmailInput,
  signInWithEmailSchema,
} from "@/schema/user.schema";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import MinimalLayout from "@/layouts/Minimal";
import { authOptions } from "@/server/auth";

// default next-auth error messages mapped for each error type.
const errors: Record<SignInErrorTypes, string> = {
  Signin: "Try signing in with a different account.",
  OAuthSignin: "Try signing in with a different account.",
  OAuthCallback: "Try signing in with a different account.",
  OAuthCreateAccount: "Try signing in with a different account.",
  EmailCreateAccount: "Try signing in with a different account.",
  Callback: "Try signing in with a different account.",
  OAuthAccountNotLinked:
    "To confirm your identity, sign in with the same account you used originally.",
  EmailSignin: "The e-mail could not be sent.",
  CredentialsSignin:
    "Sign in failed. Check the details you provided are correct.",
  SessionRequired: "Please sign in to access this page.",
  default: "Unable to sign in.",
};

const SigninPage: NextPage = () => {
  const router = useRouter();
  const errorType = router.query.error as SignInErrorTypes;
  const callbackUrl = router.query.callbackUrl as string;

  const { handleSubmit, register } = useForm<SignInWithEmailInput>({
    resolver: zodResolver(signInWithEmailSchema),
  });

  const onEmailSubmit = useCallback(
    (values: SignInWithEmailInput) => {
      signIn("credentials", {
        ...values,
        callbackUrl: callbackUrl || "/dashboard",
      });
    },
    [callbackUrl]
  );

  return (
    <MinimalLayout>
      <div className="min-h-50-screen relative m-4 flex items-start overflow-hidden rounded-xl bg-[url('/assets/img/curved-images/curved9.jpg')] bg-cover bg-center p-0 pb-56 pt-12">
        <span className="absolute left-0 top-0 h-full w-full bg-gradient-to-tl from-gray-900 to-slate-800 bg-cover bg-center opacity-60"></span>
        <div className="container z-10">
          <div className="-mx-3 flex flex-wrap justify-center">
            <div className="lg:flex-0 mx-auto w-full max-w-full shrink-0 px-3 text-center lg:w-5/12">
              <h1
                className="mb-2 mt-12 text-white"
                style={{
                  fontSize: "3rem",
                  lineHeight: 1.25,
                  fontWeight: 700,
                }}
              >
                Welcome!
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="-mx-3 -mt-48 flex flex-wrap justify-center md:-mt-56 lg:-mt-48">
          <div className="md:flex-0 mx-auto w-full max-w-full shrink-0 px-3 md:w-7/12 lg:w-5/12 xl:w-4/12">
            <div className="shadow-soft-xl relative z-0 flex min-w-0 flex-col break-words rounded-2xl border-0 bg-white bg-clip-border">
              <div className="border-black/12.5 rounded-t-2xl border-b-0 border-solid p-6 text-center">
                <h5>Sign in</h5>
              </div>

              <div className="flex-auto p-6 text-center">
                <form
                  role="form text-left"
                  onSubmit={handleSubmit(onEmailSubmit)}
                >
                  <div className="mb-4">
                    <input
                      type="email"
                      className="focus:shadow-soft-primary-outline leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 bg-white bg-clip-padding px-3 py-2 text-sm font-normal text-gray-700 transition-all focus:border-fuchsia-300 focus:bg-white focus:text-gray-700 focus:outline-none focus:transition-shadow"
                      placeholder="Email"
                      aria-label="Email"
                      aria-describedby="email-addon"
                      {...register("username")}
                    />
                  </div>
                  <div className="mb-4">
                    <input
                      type="password"
                      className="focus:shadow-soft-primary-outline leading-5.6 ease-soft block w-full appearance-none rounded-lg border border-solid border-gray-300 bg-white bg-clip-padding px-3 py-2 text-sm font-normal text-gray-700 transition-all focus:border-fuchsia-300 focus:bg-white focus:text-gray-700 focus:outline-none focus:transition-shadow"
                      placeholder="Password"
                      aria-label="Password"
                      aria-describedby="password-addon"
                      {...register("password")}
                    />
                  </div>
                  <div className="min-h-6 mb-0.5 flex items-center space-x-2 text-left">
                    <Switch id="rememberMe" />
                    <Label htmlFor="rememberMe" className="ml-3">
                      Remember Me
                    </Label>
                  </div>
                  <div className="text-center">
                    <button
                      type="submit"
                      className="active:opacity-85 hover:scale-102 hover:shadow-soft-xs leading-pro ease-soft-in tracking-tight-soft shadow-soft-md bg-150 bg-x-25 mb-2 mt-6 inline-block w-full cursor-pointer rounded-lg border-0 bg-transparent bg-gradient-to-tl from-blue-600 to-cyan-400 px-6 py-3 text-center align-middle text-xs font-bold uppercase text-white transition-all hover:border-slate-700 hover:bg-slate-700 hover:text-white"
                    >
                      Sign in
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MinimalLayout>
  );
};

export default SigninPage;

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session = await getServerSession(context.req, context.res, authOptions);

  // If the user is already logged in, redirect.
  if (session) {
    return { redirect: { destination: "/" } };
  }

  // Could return the providers as an array if we wanted.
  // const providers = await getProviders();

  return {
    props: {},
  };
}
