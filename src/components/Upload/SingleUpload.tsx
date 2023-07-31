/* eslint-disable */
import { api } from "@/utils/api";
import React, { useState, useCallback, useMemo, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { env } from "@/env.mjs";
import { IFile } from "@/interface";
import { Button } from "../ui/button";
import axios from "axios";

interface IProps {
  myFiles?: IFile | null;
  setMyFiles?: any;
  title?: string;
  getLoadingState?: (value: boolean) => void;
}

const SingleUpload = ({
  myFiles,
  setMyFiles,
  title,
  getLoadingState,
}: IProps) => {
  const [submitDisabled, setSubmitDisabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const apiUtils = api.useContext();
  console.log("loading", loading);
  useEffect(() => {
    if (getLoadingState) {
      getLoadingState(loading);
    }
  }, [loading]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles, open } =
    useDropzone({
      maxFiles: 1,
      maxSize: 5 * 2 ** 30, // roughly 5GB
      multiple: false,
      onDropAccepted: (files, _event) => {
        setLoading(true);

        const raw = files[0] as File;
        const finalFile = {
          raw,
          preview: URL.createObjectURL(raw),
        };

        setMyFiles(finalFile);
        uploadImage(finalFile);
      },
    });

  // const removeFile = (file: any) => () => {
  //   const newFiles = [...myFiles];
  //   newFiles.splice(newFiles.indexOf(file), 1);
  //   setMyFiles(newFiles);
  // };

  const remove = () => {
    setMyFiles(null);
  };

  const files = useMemo(() => {
    if (!submitDisabled)
      return acceptedFiles.map((file) => (
        <li key={file.name}>
          {file.name} - {file.size} bytes
        </li>
      ));
    return null;
  }, [acceptedFiles, submitDisabled]);

  const uploadImage = async ({ raw }: any) => {
    if (raw) {
      const formData = new FormData();
      formData.append("file", raw);

      await axios
        .post("/api/uploads", formData)
        .then((response: any) => {
          console.log(response);
          console.log("Successfully uploaded ", raw.name);

          setMyFiles({
            raw,
            preview: response.data.url,
          });
        })
        .catch((err: any) => console.log("err", err));
      setLoading(false);
    }
  };
  return (
    <div className="shadow-soft-xl relative flex h-auto min-w-0 flex-col break-words rounded-2xl border-0  bg-clip-border">
      <div className="flex-auto p-6">
        <h5 className="font-bold">{title ?? "Image"}</h5>
        <div className="-mx-3 flex flex-wrap">
          <div className="flex-0 relative w-full max-w-full px-3">
            {myFiles ? (
              <>
                <img
                  className="shadow-soft-3xl mt-4 max-h-[300px] w-full rounded-xl object-cover"
                  src={myFiles?.preview}
                  alt="product_image"
                />

                <button
                  type="button"
                  className="absolute right-3 top-0 inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                  onClick={remove}
                >
                  <span className="sr-only">Close menu</span>

                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      stroke-width="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                {loading && (
                  <div className="absolute bottom-0 left-0 right-0 top-0 z-10 flex h-full w-full items-center justify-center bg-white bg-opacity-60">
                    <div className="flex items-center">
                      <span className="mr-4 text-3xl">Loading</span>
                      <svg
                        className="h-5 w-5 animate-spin text-gray-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          stroke-width="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div
                className="flex w-full items-center justify-center"
                {...getRootProps()}
              >
                <label
                  htmlFor="dropzone-file"
                  className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100"
                >
                  <div className="flex flex-col items-center justify-center pb-6 pt-5">
                    <svg
                      className="mb-3 h-10 w-10 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        stroke-width="2"
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      ></path>
                    </svg>
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="text-xs text-gray-500">
                      SVG, PNG, JPG or GIF (MAX. 800x400px)
                    </p>
                  </div>
                  <input
                    id="dropzone-file"
                    type="file"
                    className="hidden"
                    {...getInputProps()}
                  />
                </label>
              </div>
            )}
          </div>
          <div className="flex-0 mt-6 w-full max-w-full  px-3">
            <div className="flex gap-7">
              <Button size={"sm"} variant={"accent"} onClick={open}>
                Edit
              </Button>
              <Button size={"sm"} variant={"secondary"} onClick={remove}>
                Remove
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleUpload;
