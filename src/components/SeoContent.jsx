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
          <li>CDAO–2027 — a digital artifact olympiad platform for CASPAM / BZU Multan.</li>
          <li>VELORA — a luxury restaurant website concept.</li>
          <li>Summit Roofing — a service-business website concept.</li>
          <li>Personal Portfolio — a cinematic web portfolio exploring interaction and digital storytelling.</li>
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
