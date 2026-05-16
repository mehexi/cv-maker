import type { CVData } from "@/lib/types";

interface DefaultThemeProps {
  data: CVData
}

export function DefaultTheme({ data }: DefaultThemeProps) {
  const { personal, summary, experience, education, skills, projects, certifications } = data;

  return (
    <div id="cv-preview" className="font-serif text-sm leading-relaxed bg-white text-black p-8 max-w-[210mm] mx-auto">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="text-2xl font-bold mb-2">{personal.fullName}</h1>
        <div className="text-xs text-gray-700 space-y-0.5">
          <p>
            {[personal.email, personal.phone, personal.location].filter(Boolean).join(" | ")}
          </p>
          <p>
            {[personal.linkedin, personal.website].filter(Boolean).join(" | ")}
          </p>
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-4">
          <h2 className="text-sm font-bold tracking-wide border-b border-gray-300 pb-0.5 mb-1.5">
            Summary
          </h2>
          <p className="text-xs">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold tracking-wide border-b border-gray-300 pb-0.5 mb-1.5">
            Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-2.5">
              <div className="flex justify-between items-baseline">
                <p className="text-xs font-semibold">
                  {exp.jobTitle}{exp.company ? ` \u2014 ${exp.company}${exp.location ? `, ${exp.location}` : ""}` : ""}
                </p>
                <p className="text-xs text-gray-600 shrink-0 ml-2">
                  {exp.startDate} \u2013 {exp.endDate}
                </p>
              </div>
              {exp.bullets.filter(Boolean).length > 0 && (
                <ul className="list-disc list-inside text-xs mt-0.5 space-y-0.5">
                  {exp.bullets.filter(Boolean).map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold tracking-wide border-b border-gray-300 pb-0.5 mb-1.5">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <div className="flex justify-between items-baseline">
                <p className="text-xs font-semibold">
                  {edu.degree}{edu.institution ? ` \u2014 ${edu.institution}${edu.location ? `, ${edu.location}` : ""}` : ""}
                </p>
                <p className="text-xs text-gray-600 shrink-0 ml-2">
                  {edu.startDate} \u2013 {edu.endDate}
                </p>
              </div>
              {edu.gpa && <p className="text-xs text-gray-700">GPA: {edu.gpa}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold tracking-wide border-b border-gray-300 pb-0.5 mb-1.5">
            Skills
          </h2>
          <p className="text-xs">{skills.join(", ")}</p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold tracking-wide border-b border-gray-300 pb-0.5 mb-1.5">
            Projects
          </h2>
          {projects.map((proj) => (
            <div key={proj.id} className="mb-2">
              <div className="flex justify-between items-baseline">
                <p className="text-xs font-semibold">{proj.name}</p>
                {proj.link && <p className="text-xs text-gray-600 shrink-0 ml-2">{proj.link}</p>}
              </div>
              {proj.description && <p className="text-xs">{proj.description}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm font-bold tracking-wide border-b border-gray-300 pb-0.5 mb-1.5">
            Certifications
          </h2>
          {certifications.map((cert) => (
            <div key={cert.id} className="flex justify-between items-baseline mb-1">
              <p className="text-xs">
                {cert.name}{cert.issuer ? ` \u2014 ${cert.issuer}` : ""}
              </p>
              {cert.date && <p className="text-xs text-gray-600 shrink-0 ml-2">{cert.date}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
