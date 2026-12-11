import PageShell from "@/components/PageShell";
import AboutPage from "@/views/about";

export const metadata = {
  title: "About Abdul Wahab — Student & Digital Creator",
  description: "Meet Abdul Wahab, a student and independent digital creator from Pakistan learning through web development and creative technology projects.",
  alternates: { canonical: "https://abdul-wahab-cinematic-portfolio-abdulwahabbusiness211-3898.vercel.app/about" },
  openGraph: { title: "About Abdul Wahab — Student & Digital Creator", description: "Meet Abdul Wahab, a student and independent digital creator from Pakistan learning through web development and creative technology projects." },
};

export default function Page() {
  return (
    <PageShell>
      <style>{`.bottom-blur { display: none !important; }`}</style>
      <AboutPage />
    </PageShell>
  );
}
