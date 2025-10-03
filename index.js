import { PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";
import path from "path";
import mime from "mime-types";
import s3 from "./s3.js";

const filePath = path.join(process.cwd(), "icon-1024.png");
const fileContent = fs.readFileSync(filePath);
const contentType = mime.lookup(filePath) || "application/octet-stream";

await s3.send(new PutObjectCommand({
  Bucket: "test",
  Key: "uploads/icon-1024.png",
  Body: fileContent,
  ContentType: contentType,
}));

console.log("✅ Upload thành công!");
