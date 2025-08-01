import type { Metadata } from "next";
import { AboutClientPage } from "@/components/about/AboutClientPage";

export const metadata: Metadata = {
  title: "من نحن",
  description: "رواد الحلول المتكاملة لمكافحة الآفات، نجمع بين الخبرة والتكنولوجيا لضمان بيئة صحية وآمنة.",
};

export default function AboutPage() {
  return <AboutClientPage />;
}
