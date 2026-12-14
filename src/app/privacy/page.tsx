import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How PebbleSeek collects, uses and protects personal data.",
  alternates: { canonical: "/privacy/" },
  // Placeholder text: keep it out of search results until the final policy is published.
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="Placeholder">
      <h2>Information we collect</h2>
      <p>[Placeholder] Describe the personal data PebbleSeek collects from recruiters and candidates.</p>
      <h2>How we use information</h2>
      <p>[Placeholder] Describe how the data is used, including resume screening and interview scoring.</p>
      <h2>Interview recordings</h2>
      <p>[Placeholder] Describe how recordings and transcripts are stored, who can access them and for how long.</p>
      <h2>Your rights</h2>
      <p>[Placeholder] Describe how people can access, correct or delete their data.</p>
      <h2>Contact</h2>
      <p>[Placeholder] Add the contact details for privacy questions.</p>
    </LegalPage>
  );
}
