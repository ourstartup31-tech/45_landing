export interface LegalSection {
  number: string;
  heading: string;
  body: string[];
}

export interface LegalDocument {
  markerLabel: string;
  titleLineOne: string;
  titleLineTwo: string;
  subtitle: string;
  effectiveDate: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY: LegalDocument = {
  markerLabel: "45° LEGAL // PRIVACY",
  titleLineOne: "PRIVACY",
  titleLineTwo: "POLICY",
  subtitle:
    "How 45° collects, uses, stores, and protects information shared across our studio website and project inquiry channels.",
  effectiveDate: "EFFECTIVE DECEMBER 2026",
  sections: [
    {
      number: "01",
      heading: "Information We Collect",
      body: [
        "When you submit a project inquiry or contact 45°, we collect only the details you choose to provide—such as your name, work email address, organization, selected domain, and project brief.",
        "Like most modern web applications, our hosting infrastructure may also record standard technical request metadata (such as browser type, viewport dimensions, and anonymous server performance metrics) required to serve the site reliably.",
      ],
    },
    {
      number: "02",
      heading: "How We Use Your Information",
      body: [
        "Information shared through our inquiry forms or direct email (creativemedia45d@gmail.com) is used exclusively to evaluate your brief, schedule discovery conversations, prepare tailored proposals, and deliver contracted creative or engineering work.",
        "We do not sell, rent, or trade your personal or organizational contact information to third-party data brokers or external marketing lists.",
      ],
    },
    {
      number: "03",
      heading: "Session Preferences & Storage",
      body: [
        "This website uses lightweight browser session storage solely to control interface behavior—such as ensuring the opening brand reveal plays once per session rather than interrupting subsequent navigation.",
        "We do not deploy intrusive cross-site advertising trackers across your browsing session.",
      ],
    },
    {
      number: "04",
      heading: "Confidentiality of Shared Materials",
      body: [
        "Project briefs, creative concepts, architectural specifications, and brand assets shared during discovery or active engagements are treated as confidential studio correspondence accessible only to relevant team members and contracted specialists bound by confidentiality obligations.",
      ],
    },
    {
      number: "05",
      heading: "Data Retention & Security",
      body: [
        "We retain inquiry records and project communications only for as long as necessary to fulfill studio collaborations, maintain accurate business records, or satisfy applicable legal obligations.",
        "Reasonable administrative and technical safeguards are maintained to prevent unauthorized access, alteration, or disclosure of stored correspondence.",
      ],
    },
    {
      number: "06",
      heading: "Your Rights & Contact",
      body: [
        "You may request access to, correction of, or deletion of personal information previously submitted to 45° at any time by writing to creativemedia45d@gmail.com.",
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS: LegalDocument = {
  markerLabel: "45° LEGAL // TERMS",
  titleLineOne: "TERMS &",
  titleLineTwo: "CONDITIONS",
  subtitle:
    "The terms governing access to the 45° portfolio website and general studio engagement principles for creative media and software services.",
  effectiveDate: "EFFECTIVE DECEMBER 2026",
  sections: [
    {
      number: "01",
      heading: "Acceptance of Terms",
      body: [
        "By accessing or browsing this website operated by 45° (Creative Media × Technology Solutions), you agree to be bound by these Terms & Conditions and all applicable laws. If you do not agree with any provision below, please discontinue use of the site.",
      ],
    },
    {
      number: "02",
      heading: "Website & Studio Intellectual Property",
      body: [
        "All brand marks, visual systems, case study films, photography, interface concepts, copywriting, and source code presented on this site are owned by or licensed to 45° and are protected under applicable copyright and trademark laws.",
        "You may view and share links to public portfolio pages for evaluation or reference, but you may not reproduce, scrape, republish, or commercially exploit site assets without prior written consent.",
      ],
    },
    {
      number: "03",
      heading: "Scope of Client Engagements",
      body: [
        "No information displayed on this website—including indicative capabilities, process stages, or case studies—constitutes a binding commercial offer. All client engagements for film production, brand systems, web engineering, or software delivery are governed exclusively by a separately executed Statement of Work (SOW) or Master Services Agreement.",
      ],
    },
    {
      number: "04",
      heading: "Deliverables, Revisions & Handoff",
      body: [
        "Specific production milestones, revision cycles, acceptance criteria, payment schedules, and post-handoff intellectual property assignments are defined in writing within each project's governing agreement before work commences.",
      ],
    },
    {
      number: "05",
      heading: "Disclaimer & Limitation of Liability",
      body: [
        "This website and its showcase materials are provided on an \"as-is\" and \"as-available\" basis without warranties of any kind. To the fullest extent permitted by law, 45° shall not be liable for any indirect, incidental, or consequential damages arising from your access to or inability to access this site.",
      ],
    },
    {
      number: "06",
      heading: "Updates & Contact",
      body: [
        "45° reserves the right to revise these Terms & Conditions at any time by updating this page. Questions regarding legal terms, licensing, or studio agreements may be directed to creativemedia45d@gmail.com.",
      ],
    },
  ],
};
