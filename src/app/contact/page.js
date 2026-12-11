import PageShell from "@/components/PageShell";
import ContactPage from "@/views/contact";

export const metadata = {
  title: "Contact Abdul Wahab",
  description: "Contact Abdul Wahab about web projects, digital experiences and creative technology.",
  alternates: { canonical: "https://abdul-wahab-cinematic-portfolio-abdulwahabbusiness211-3898.vercel.app/contact" },
  openGraph: { title: "Contact Abdul Wahab", description: "Contact Abdul Wahab about web projects, digital experiences and creative technology." },
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
