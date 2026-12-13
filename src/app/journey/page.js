import PageShell from "@/components/PageShell";
import StudioPage from "@/components/StudioPage";

export const metadata = {
  title: "Journey — Abdul Wahab",
  description: "The learning and building journey of Abdul Wahab, a student and independent digital creator.",
  alternates: { canonical: "https://abdulwahab-portfolio-aw.vercel.app/journey" },
  openGraph: { title: "Journey — Abdul Wahab", description: "The learning and building journey of Abdul Wahab, a student and independent digital creator.", url: "https://abdulwahab-portfolio-aw.vercel.app/journey" },
};

export default function JourneyPage() {
  return <PageShell><StudioPage mode="journey" /></PageShell>;
}
