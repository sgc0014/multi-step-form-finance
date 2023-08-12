/* eslint-disable @typescript-eslint/restrict-plus-operands */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/restrict-template-expressions */
/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { Metadata } from "next";
import Image from "next/image";

import { DataTable } from "@/components/data-table";

export const metadata: Metadata = {
  title: "Tasks",
  description: "A task and issue tracker build using Tanstack Table.",
};

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { useRouter } from "next/router";
import { api } from "@/utils/api";

export default function TaskPage({ data }: any) {
  const router = useRouter();

  const clickHandler = (state: any) => {
    router.push(`/dashboard/career/${state?.id}/edit`);
  };
  const columns: ColumnDef<{ id: string }>[] = [
    {
      accessorKey: "company",
      header: "Company",
    },
    {
      accessorKey: "category",
      header: "Category",
    },
    {
      accessorKey: "place",
      header: "Place",
    },
    {
      accessorKey: "noOfOpening",
      header: "No of opening",
    },
    {
      accessorKey: "imgUrl",
      header: "Image",
      cell: ({ row }) => {
        const image: string = row.getValue("imgUrl");
        const title: string = row.getValue("title");
        console.log("row", image);
        return (
          <img
            className="inline-block h-12 w-12 rounded-full ring-2 ring-white"
            src={image}
            alt={title}
          />
        );
      },
    },
    {
      id: "actions",
      header: "Actions",

      cell: ({ row }) => {
        const item = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant={"ghost"} className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => clickHandler(item)}>
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setDeleteItem(item)}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const [deleteItem, setDeleteItem] = useState<any>(null);

  const { mutate, isLoading: deleteLoading } = api.career.delete.useMutation({
    onSuccess: () => {
      router.reload();
    },
    onError: () => {
      alert("Error");
    },
  });

  const deleteAction = (item: any) => {
    mutate({
      id: item?.id,
    });
  };

  const cancelDelete = () => {
    setDeleteItem(null);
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
            <h2 className="text-2xl font-bold tracking-tight">Welcome back!</h2>
            <p className="text-muted-foreground">
              Here&apos;s a list of your tasks for this month!
            </p>
          </div>
          <Link href={"/dashboard/career/add"}>
            <Button>Add Career</Button>
          </Link>
        </div>
        <DataTable
          data={data}
          columns={columns}
          deleteItem={deleteItem}
          onDelete={deleteAction}
          onDeleteDecline={cancelDelete}
          onCloseDelete={cancelDelete}
          deleteTitle={
            "Are you sure you want to delete the job ?"
          }
          deleteLoading={deleteLoading}
        />
      </div>
    </>
  );
}
