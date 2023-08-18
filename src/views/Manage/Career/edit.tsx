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

import SingleUpload from "@/components/Upload/SingleUpload";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/react-hook-form/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IFile } from "@/interface";
import { api } from "@/utils/api";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/calendar";
import { addDays, format } from "date-fns";
import { DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";

export default function TaskPage({ careerData }: any) {
  const router = useRouter();
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 1),
  });

  const form = useForm<any>({
    defaultValues: {
      company: careerData?.company ?? "",
      title: careerData?.title ?? "",
      category: careerData?.category ?? "",
      qualification: careerData?.qualification ?? "",
      salary: careerData?.salary ?? "",
      place: careerData?.place ?? "",
      noOfOpening: careerData?.noOfOpening ?? "",
    },
  });

  const [featuredImage, setFeaturedImage] = useState<IFile | null>(null);
  const [imageUploading, setImageUploading] = useState<boolean>(false);

  useEffect(() => {
    if (careerData?.imgUrl) {
      setFeaturedImage({ raw: null, preview: careerData?.imgUrl });
    }
  }, [careerData?.imgUrl]);
  useEffect(() => {
    if (careerData?.dateFrom && careerData?.dateTo) {
      setDate({
        from: careerData?.dateFrom,
        to: careerData?.dateTo,
      });
    }
  }, [careerData]);

  const { mutate, error } = api.career.update.useMutation({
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
      id: careerData?.id,
      imgUrl: featuredImage?.preview ?? "",
      company: values?.company ?? "",
      title: values?.title ?? "",
      category: values?.category ?? "",
      dateFrom:
        (date?.from ? format(new Date(date.from), "yyyy-LL-dd") : "") ?? "",
      dateTo: (date?.to ? format(new Date(date.to), "yyyy-LL-dd") : "") ?? "",
      qualification: values?.qualification ?? "",
      salary: Number(values?.salary) ?? "",
      place: values?.place ?? "",
      noOfOpening: Number(values?.noOfOpening) ?? "",
    });
  };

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
            <h2 className="text-2xl font-bold tracking-tight">Add Career</h2>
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
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Title" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company</FormLabel>
                  <FormControl>
                    <Input placeholder="Company name" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start bg-none text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(new Date(date.from), "LLL dd, y")} -{" "}
                        {format(new Date(date.to), "LLL dd, y")}
                      </>
                    ) : (
                      format(new Date(date.from), "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <Input placeholder="Job Type" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="qualification"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Minimum Qualification</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      id="qualification"
                      placeholder="Minimum qualification required"
                      defaultValue=""
                      className="col-span-2 h-28 resize-none shadow-[none]"
                      rows={5}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="place"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Place</FormLabel>
                  <FormControl>
                    <Input placeholder="Country" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="salary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Salary</FormLabel>
                  <FormControl>
                    <Input placeholder="Salary" type="number" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="noOfOpening"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>No of opening</FormLabel>
                  <FormControl>
                    <Input placeholder="Job Opening" type="number" {...field} />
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
