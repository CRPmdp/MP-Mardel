// server/uploadthing.ts
import { createUploadthing, type FileRouter } from "uploadthing/express";

const f = createUploadthing();

export const uploadRouter = {
  // Endpoint para las denuncias
  denunciaAdjuntos: f({
    image: { maxFileSize: "16MB", maxFileCount: 10 },
    video: { maxFileSize: "256MB", maxFileCount: 3 },
    pdf: { maxFileSize: "16MB", maxFileCount: 5 },
  }).onUploadComplete((data) => {
    console.log("✅ Archivo subido a UploadThing:", data.file.url);
    // Acá podrías guardar la URL en Firestore si quisieras,
    // pero lo haremos desde el cliente para mantener el flujo actual.
  }),
} satisfies FileRouter;

export type OurFileRouter = typeof uploadRouter;