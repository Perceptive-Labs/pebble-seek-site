import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms that apply to using PebbleSeek.",
  alternates: { canonical: "/terms/" },
  // Placeholder text: keep it out of search results until the final terms are published.
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="Placeholder">
      <h2>Using PebbleSeek</h2>
      <p>[Placeholder] Describe who may use the service and the account rules.</p>
      <h2>Your content</h2>
      <p>[Placeholder] Describe ownership of jobs, resumes, recordings and other content.</p>
      <h2>Acceptable use</h2>
      <p>[Placeholder] Describe what is not allowed.</p>
      <h2>Liability</h2>
      <p>[Placeholder] Describe warranties and limitations of liability.</p>
      <h2>Contact</h2>
      <p>[Placeholder] Add the contact details for questions about these terms.</p>
    </LegalPage>
  );
}
