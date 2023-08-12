/* eslint-disable */
import React, { useState } from "react";
import dynamic from "next/dynamic";

import { convertToRaw } from "draft-js";
import { useFormContext, Controller } from "react-hook-form";

const Editor = dynamic(
  () => import("react-draft-wysiwyg").then((mod) => mod.Editor),
  { ssr: false }
);

import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";

/**
 * Component that provides basic Rich Text Editor.
 */
const RichEditor = ({ name }: RichEditorProps) => {
  const { register } = useFormContext();

  return (
    <Controller
      name={name}
      render={({ field: { value, onChange } }) => (
        <Editor
          editorState={value}
          onEditorStateChange={onChange}
          wrapperClassName="demo-wrapper"
          editorClassName="demo-editor"
          editorStyle={{ height: "200px" }}
        />
      )}
    />
  );
};

interface RichEditorProps {
  name: string;
  onUpdate?: (value: string) => void;
}

export default RichEditor;
