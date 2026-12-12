/** Search-readable profile content. Keep this aligned with the visible portfolio. */
export default function SeoContent() {
  return (
    <div className="sr-only" itemScope itemType="https://schema.org/Person">
      <h1 itemProp="name">Abdul Wahab — Student, Digital Creator & Web Developer</h1>
      <p itemProp="description">
        Abdul Wahab is a student and independent digital creator from Pakistan who learns by building websites,
        digital products and creative technology projects. His selected work includes CDAO–2027, VELORA,
        Summit Roofing and his personal portfolio.
      </p>
      <p itemProp="jobTitle">Student and Independent Digital Creator</p>
      <section aria-label="Selected projects">
        <h2>Selected Projects</h2>
        <ul>
          <li>VELORA — a restaurant website concept.</li>
          <li>Summit Roofing — a roofing business website concept.</li>
          <li>AUREL Estates — a real estate website concept.</li>
          <li>Maison Élan — a fashion storefront concept.</li>
          <li>NOVA AI — an AI product and SaaS website concept.</li>
          <li>SOLÉA Resorts — a luxury hospitality website concept.</li>
          <li>VITALIS — a healthcare website concept.</li>
          <li>APEX Automotive — an automotive showcase website concept.</li>
          <li>FRAME Studio — a creative agency website concept.</li>
          <li>CDAO–2027 — a digital artifact olympiad initiative for CASPAM / BZU Multan.</li>
        </ul>
      </section>
      <section aria-label="Skills and interests">
        <h2>Skills and Interests</h2>
        <p itemProp="knowsAbout">
          HTML, CSS, JavaScript, React, Next.js, Python, PostgreSQL, Git, GitHub, Vercel,
          website development, interface design, digital projects and AI-assisted automation.
        </p>
      </section>
      <section aria-label="Contact">
        <h2>Contact Abdul Wahab</h2>
        <p><a itemProp="email" href="mailto:abdulwahabbusiness211@gmail.com">abdulwahabbusiness211@gmail.com</a></p>
      </section>
    </div>
  );
}
