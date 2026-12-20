import React from "react";
import { getCmsData } from "@/lib/cms";
import { ConsultationClient } from "@/components/ConsultationClient";

export const dynamic = "force-dynamic";

export default async function ConsultationPage() {
  const data = await getCmsData();
  return <ConsultationClient data={data} />;
}
