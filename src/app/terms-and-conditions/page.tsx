import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/LegalDocumentPage";
import { TERMS_AND_CONDITIONS } from "@/data/legalData";

export const metadata: Metadata = {
  title: "Terms & Conditions — 45° Creative Media × Technology Solutions",
  description:
    "Terms governing access to the 45° portfolio website and general creative media and technology engagement principles.",
};

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentPage
      document={TERMS_AND_CONDITIONS}
      alternateLink={{
        href: "/privacy-policy",
        label: "Privacy Policy",
      }}
    />
  );
}
