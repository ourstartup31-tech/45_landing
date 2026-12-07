import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/LegalDocumentPage";
import { PRIVACY_POLICY } from "@/data/legalData";

export const metadata: Metadata = {
  title: "Privacy Policy — 45° Creative Media × Technology Solutions",
  description:
    "How 45° handles studio project inquiries, confidentiality, browser session preferences, and contact data.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      document={PRIVACY_POLICY}
      alternateLink={{
        href: "/terms-and-conditions",
        label: "Terms & Conditions",
      }}
    />
  );
}
