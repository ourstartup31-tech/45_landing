import type { Metadata } from "next";
import { AboutDetailPage } from "@/components/AboutDetailPage";

export const metadata: Metadata = {
  title: "About 45° — Creative Media × Technology Solutions",
  description:
    "45° combines creative thinking, visual storytelling and software engineering to transform ambitious ideas into measurable outcomes.",
};

export default function AboutPage() {
  return <AboutDetailPage />;
}
