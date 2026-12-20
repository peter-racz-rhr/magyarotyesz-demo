import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Imprint" };

export default function Page() {
  return <LegalPage doc="imprint" />;
}
