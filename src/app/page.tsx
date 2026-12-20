import React from "react";
import { getCmsData } from "@/lib/cms";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getCmsData();
  return <HomeClient data={data} />;
}
