import PageShell from "@/components/PageShell";
import AboutPage from "@/views/about";

export const dynamic = "force-dynamic";\n\nexport const metadata = {
  title: "About Abdul Wahab",
  description: "Abdul Wahab is a student and digital creator from Pakistan. Learn about his web development projects, creative technology interests and current skills.",
  alternates: { canonical: "https://abdul-wahab-cinematic-portfolio-abdulwahabbusiness211-3898.vercel.app/about" },
  openGraph: { title: "About Abdul Wahab", description: "A student and digital creator from Pakistan exploring web development and creative technology." },
};

export default function Page() {
  return (
    <PageShell>
      <style>{`.bottom-blur { display: none !important; }`}</style>
      <AboutPage />
    </PageShell>
  );
}
