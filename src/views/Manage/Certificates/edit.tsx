/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Tasks",
  description: "A task and issue tracker build using Tanstack Table.",
};

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/react-hook-form/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, useForm, FormProvider, Controller } from "react-hook-form";
import SingleUpload from "@/components/Upload/SingleUpload";
import { useEffect, useState } from "react";
import { IFile } from "@/interface";
import { api } from "@/utils/api";
import { useRouter } from "next/router";
import { toast } from "@/components/ui/use-toast";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function TaskPage({ newsData }: any) {
  const router = useRouter();

  const form = useForm<any>({
    defaultValues: {
      name: newsData?.title ?? "",
      type: newsData?.type ?? "",
    },
  });

  const [featuredImage, setFeaturedImage] = useState<IFile | null>(null);
  const [imageUploading, setImageUploading] = useState<boolean>(false);

  useEffect(() => {
    if (newsData?.imgUrl) {
      setFeaturedImage({ raw: null, preview: newsData?.imgUrl });
    }
  }, [newsData?.imgUrl]);

  const { mutate, error } = api.documents.update.useMutation({
    onSuccess: () => {
      router.reload();
    },
    onError: () => {
      console.error("Error", error);
      alert("Error");
    },
  });

  const onSubmit = (values: any) => {
    mutate({
      id: newsData?.id,
      title: values.name,
      type: values.type,
      imgUrl: featuredImage?.preview ?? "",
    });
  };
  const options = [
    { value: "Legal Documents", label: "Legal Documents" },
    { value: "Certificates", label: "Certificates" },
    { value: "Letter of Appreciations", label: "Letter of Appreciations" },
  ];

  return (
    <>
      <div className="md:hidden">
        <Image
          src="/examples/tasks-light.png"
          width={1280}
          height={998}
          alt="Playground"
          className="block dark:hidden"
        />
        <Image
          src="/examples/tasks-dark.png"
          width={1280}
          height={998}
          alt="Playground"
          className="hidden dark:block"
        />
      </div>
      <div className="hidden h-full flex-1 flex-col space-y-8 p-8 md:flex">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Edit News</h2>
          </div>
        </div>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 ">
            <SingleUpload
              myFiles={featuredImage}
              setMyFiles={setFeaturedImage}
              getLoadingState={(value) => setImageUploading(value)}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <FormControl>
                    <Controller
                      name="type"
                      render={({ field }) => (
                        <Select
                          defaultValue={field.value}
                          value={field.value}
                          onValueChange={(value) => {
                            console.log(value);
                            field.onChange(value);
                          }}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectLabel>Category</SelectLabel>
                              {options &&
                                options.map((el) => (
                                  <SelectItem key={el?.label} value={el?.value}>
                                    {el?.label}
                                  </SelectItem>
                                ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button type="submit">Submit</Button>
          </form>
        </FormProvider>
      </div>
    </>
  );
}
