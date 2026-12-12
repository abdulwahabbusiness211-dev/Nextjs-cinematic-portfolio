import PageShell from "@/components/PageShell";
import StudioPage from "@/components/StudioPage";

export const metadata = {
  title: "Journey — Abdul Wahab",
  description: "The learning and building journey of Abdul Wahab, a student and independent digital creator.",
};

export default function JourneyPage() {
  return <PageShell><StudioPage mode="journey" /></PageShell>;
}
