import PageShell from "@/components/PageShell";
import StudioPage from "@/components/StudioPage";

export const metadata = {
  title: "Capabilities — Abdul Wahab",
  description: "An overview of Abdul Wahab's developing skills in web development, visual design, AI-assisted workflows and shipping digital projects.",
  alternates: { canonical: "https://abdulwahab-portfolio-aw.vercel.app/capabilities" },
  openGraph: { title: "Capabilities — Abdul Wahab", description: "A summary of Abdul Wahab’s developing skills in web development, visual design, AI-assisted workflows and digital projects.", url: "https://abdulwahab-portfolio-aw.vercel.app/capabilities" },
};

export default function CapabilitiesPage() {
  return <PageShell><StudioPage mode="capabilities" /></PageShell>;
}
