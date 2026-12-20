import React from "react";
import { getCmsData } from "@/lib/cms";
import { EstatesClient } from "@/components/EstatesClient";

export const dynamic = "force-dynamic";

export default async function EstatesPage() {
  const data = await getCmsData();
  return <EstatesClient data={data} />;
}
