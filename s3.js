import { S3Client } from "@aws-sdk/client-s3";

const s3 = new S3Client({
  endpoint: "http://localhost:9000", // MinIO API
  region: "us-east-1",               // MinIO không check region, đặt gì cũng được
  credentials: {
    accessKeyId: "minioadmin",
    secretAccessKey: "EXAMPLE_PASSWORD_1",
  },
  forcePathStyle: true,              // Bắt buộc cho MinIO nếu không dùng DNS-style
});

export default s3;