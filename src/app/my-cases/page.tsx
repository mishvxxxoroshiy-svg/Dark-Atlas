import type { Metadata } from "next";
import { CaseStudio } from "./case-studio";

export const metadata: Metadata = {
  title: "Private Case Studio",
  description: "A private, evidence-led research workspace. Demonstration interface only.",
};

export default function MyCasesPage() {
  return <CaseStudio />;
}
