import React from "react";
import { getCmsData } from "@/lib/cms";
import { GalleryClient } from "@/components/GalleryClient";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const data = await getCmsData();
  return <GalleryClient data={data} />;
}
