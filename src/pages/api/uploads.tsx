/* eslint-disable @typescript-eslint/restrict-plus-operands */
import multer from "multer";
import path from "path";
import fs from "fs";
import { NextApiRequest, NextApiResponse } from "next";

const upload = multer({
  storage: multer.diskStorage({
    destination: "./public/uploads",
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname);
      cb(null, file.fieldname + "-" + uniqueSuffix + ext);
    },
  }),
});

const uploadMiddleware = upload.single("file");

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }
  console.log("next req", req.file);

  return new Promise((resolve, reject) => {
    uploadMiddleware(req, res, (err) => {
      console.log("req", req.file);
      if (err instanceof multer.MulterError) {
        res.status(400).json({ error: "File upload error" });
        return resolve();
      } else if (err) {
        console.error("Error handling file upload: ", err);
        res.status(500).json({ error: "Server error" });
        return resolve();
      }

      const uploadedFile = req.file;

      // Check if a file was uploaded
      if (!uploadedFile) {
        res.status(400).json({ error: "No file uploaded" });
      } else {
        // Return the URL of the uploaded image
        const publicUrl = `/uploads/${uploadedFile.filename}`;
        res.status(200).json({ url: publicUrl });
      }

      return resolve();
    });
  });
};

export default handler;
