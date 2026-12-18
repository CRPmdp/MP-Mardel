// server/index.ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import { createRouteHandler } from "uploadthing/express";
import { uploadRouter } from "./uploadthing";

const app = express();

app.use(cors()); // Permite que tu frontend en Vite (localhost:5173) llame a este server

app.use(
  "/api/uploadthing",
  createRouteHandler({
    router: uploadRouter,
    config: {
      // Opcional: podés agregar logs o configuración extra
    },
  })
);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`🚀 Servidor de UploadThing en http://localhost:${PORT}`);
});