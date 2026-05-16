import type { CVData } from "@/lib/types";

interface DefaultThemeProps {
  data: CVData
}

const styles = {
  wrapper: {
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontSize: "12px",
    lineHeight: "1.5",
    color: "#000",
    backgroundColor: "#fff",
    padding: "32px",
    maxWidth: "210mm",
    margin: "0 auto",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "20px",
  },
  name: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "8px",
    margin: "0 0 8px 0",
  },
  contactLine: {
    fontSize: "11px",
    color: "#555",
    margin: "2px 0",
  },
  section: {
    marginBottom: "16px",
  },
  sectionHeading: {
    fontSize: "13px",
    fontWeight: "bold",
    letterSpacing: "0.5px",
    borderBottom: "1px solid #ccc",
    paddingBottom: "2px",
    marginBottom: "6px",
    marginTop: 0,
  },
  entryBlock: {
    marginBottom: "10px",
  },
  entryHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  entryTitle: {
    fontSize: "12px",
    fontWeight: 600,
    margin: 0,
  },
  entryDate: {
    fontSize: "11px",
    color: "#666",
    whiteSpace: "nowrap" as const,
    marginLeft: "8px",
    flexShrink: 0,
  },
  bulletList: {
    margin: "2px 0 0 0",
    paddingLeft: "20px",
    listStyle: "disc",
  },
  bullet: {
    fontSize: "12px",
    marginBottom: "2px",
  },
  bodyText: {
    fontSize: "12px",
    margin: 0,
  },
  skillsText: {
    fontSize: "12px",
    margin: 0,
  },
  gpa: {
    fontSize: "11px",
    color: "#555",
    margin: 0,
  },
  description: {
    fontSize: "12px",
    margin: "2px 0 0 0",
  },
};

export function DefaultTheme({ data }: DefaultThemeProps) {
  const { personal, summary, experience, education, skills, projects, certifications } = data;

  return (
    <div id="cv-preview" style={styles.wrapper}>
      <div style={styles.header}>
        <h1 style={styles.name}>{personal.fullName}</h1>
        <p style={styles.contactLine}>
          {[personal.email, personal.phone, personal.location].filter(Boolean).join(" | ")}
        </p>
        <p style={styles.contactLine}>
          {[personal.linkedin, personal.website].filter(Boolean).join(" | ")}
        </p>
      </div>

      {summary && (
        <div style={styles.section}>
          <h2 style={styles.sectionHeading}>Summary</h2>
          <p style={styles.bodyText}>{summary}</p>
        </div>
      )}

      {experience.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionHeading}>Experience</h2>
          {experience.map((exp) => (
            <div key={exp.id} style={styles.entryBlock}>
              <div style={styles.entryHeader}>
                <p style={styles.entryTitle}>
                  {exp.jobTitle}
                  {exp.company
                    ? ` \u2014 ${exp.company}${exp.location ? `, ${exp.location}` : ""}`
                    : ""}
                </p>
                <p style={styles.entryDate}>
                  {exp.startDate} \u2013 {exp.endDate}
                </p>
              </div>
              {exp.bullets.filter(Boolean).length > 0 && (
                <ul style={styles.bulletList}>
                  {exp.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i} style={styles.bullet}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {education.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionHeading}>Education</h2>
          {education.map((edu) => (
            <div key={edu.id} style={styles.entryBlock}>
              <div style={styles.entryHeader}>
                <p style={styles.entryTitle}>
                  {edu.degree}
                  {edu.institution
                    ? ` \u2014 ${edu.institution}${edu.location ? `, ${edu.location}` : ""}`
                    : ""}
                </p>
                <p style={styles.entryDate}>
                  {edu.startDate} \u2013 {edu.endDate}
                </p>
              </div>
              {edu.gpa && <p style={styles.gpa}>GPA: {edu.gpa}</p>}
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionHeading}>Skills</h2>
          <p style={styles.skillsText}>{skills.join(", ")}</p>
        </div>
      )}

      {projects.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionHeading}>Projects</h2>
          {projects.map((proj) => (
            <div key={proj.id} style={styles.entryBlock}>
              <div style={styles.entryHeader}>
                <p style={styles.entryTitle}>{proj.name}</p>
                {proj.link && <p style={styles.entryDate}>{proj.link}</p>}
              </div>
              {proj.description && <p style={styles.description}>{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {certifications.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionHeading}>Certifications</h2>
          {certifications.map((cert) => (
            <div key={cert.id} style={styles.entryBlock}>
              <div style={styles.entryHeader}>
                <p style={styles.entryTitle}>
                  {cert.name}
                  {cert.issuer ? ` \u2014 ${cert.issuer}` : ""}
                </p>
                {cert.date && <p style={styles.entryDate}>{cert.date}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
