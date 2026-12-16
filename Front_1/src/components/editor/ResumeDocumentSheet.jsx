import React from 'react';
import { Globe, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const FONT_CLASS = {
  jakarta: 'font-resume-jakarta',
  dm: 'font-resume-dm',
  serif: 'font-resume-serif',
  mono: 'font-resume-mono',
};

export function ResumeDocumentSheet({ resume, className = '' }) {
  const fontClass = FONT_CLASS[resume.fontId] ?? 'font-resume-jakarta';
  const accent = resume.accentColor || '#4F46E5';
  const { personal, summary, sectionOrder } = resume;

  const renderSectionContent = (key, compact = false, darkBg = false) => {
    const headingColor = darkBg ? 'text-white/95' : 'text-slate-900';
    const textColor = darkBg ? 'text-white/85' : 'text-slate-700';
    const mutedColor = darkBg ? 'text-white/70' : 'text-slate-500';

    switch (key) {
      case 'experience': {
        if (resume.experience.length === 0) return null;
        return (
          <div className="space-y-3.5">
            {resume.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h4 className={`text-[12.5px] font-bold ${headingColor}`}>
                    {exp.role || 'Role Title'}
                  </h4>
                  <span className={`text-[10.5px] font-medium tabular-nums ${mutedColor}`}>
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className={`mt-0.5 flex items-center gap-1.5 text-[11px] font-medium ${mutedColor}`}>
                  <span style={!darkBg ? { color: accent } : undefined}>{exp.company}</span>
                  {exp.location && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </>
                  )}
                </div>
                {exp.highlights.filter(Boolean).length > 0 && (
                  <ul className={`mt-1.5 space-y-1 pl-3.5 list-disc text-[11px] leading-[1.48] ${textColor}`}>
                    {exp.highlights.filter(Boolean).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        );
      }

      case 'education': {
        if (resume.education.length === 0) return null;
        return (
          <div className="space-y-2.5">
            {resume.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <h4 className={`text-[12px] font-bold ${headingColor}`}>
                    {edu.institution || 'Institution'}
                  </h4>
                  <span className={`text-[10.5px] tabular-nums ${mutedColor}`}>
                    {edu.startDate} – {edu.endDate}
                  </span>
                </div>
                <p className={`text-[11px] ${textColor}`}>
                  {edu.degree}
                  {edu.field ? ` in ${edu.field}` : ''}
                  {edu.gpa ? ` · GPA ${edu.gpa}` : ''}
                </p>
              </div>
            ))}
          </div>
        );
      }

      case 'skills': {
        if (resume.skills.length === 0) return null;
        if (compact) {
          return (
            <div className="space-y-1.5">
              {resume.skills.map((skill) => (
                <div key={skill.id} className="flex items-center justify-between text-[10.5px]">
                  <span className={textColor}>{skill.name}</span>
                  <span className={`text-[9.5px] ${mutedColor}`}>{skill.level}</span>
                </div>
              ))}
            </div>
          );
        }
        return (
          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px]">
            {resume.skills.map((skill, i) => (
              <span key={skill.id} className={textColor}>
                <strong className="font-semibold">{skill.name}</strong>
                <span className={`ml-1 text-[10px] ${mutedColor}`}>({skill.level})</span>
                {i < resume.skills.length - 1 && (
                  <span className="ml-3 text-slate-300" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        );
      }

      case 'projects': {
        if (resume.projects.length === 0) return null;
        return (
          <div className="space-y-2.5">
            {resume.projects.map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className={`text-[12px] font-bold ${headingColor}`}>
                    {proj.name}
                    {proj.role && (
                      <span className={`ml-1.5 font-normal text-[10.5px] ${mutedColor}`}>
                        · {proj.role}
                      </span>
                    )}
                  </h4>
                  {proj.link && <span className={`text-[10px] ${mutedColor}`}>{proj.link}</span>}
                </div>
                {proj.description && (
                  <p className={`mt-0.5 text-[11px] leading-[1.45] ${textColor}`}>
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        );
      }

      case 'certifications': {
        if (resume.certifications.length === 0) return null;
        return (
          <div className="space-y-2">
            {resume.certifications.map((cert) => (
              <div key={cert.id} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className={`text-[11.5px] font-semibold ${headingColor}`}>{cert.name}</span>
                  <span className={`ml-1.5 text-[10.5px] ${mutedColor}`}>
                    — {cert.issuer}
                    {cert.credentialId ? ` (${cert.credentialId})` : ''}
                  </span>
                </div>
                <span className={`text-[10.5px] tabular-nums ${mutedColor}`}>{cert.date}</span>
              </div>
            ))}
          </div>
        );
      }

      case 'languages': {
        if (resume.languages.length === 0) return null;
        return (
          <div className={compact ? 'space-y-1.5' : 'flex flex-wrap gap-x-5 gap-y-1'}>
            {resume.languages.map((lang) => (
              <div key={lang.id} className="flex items-center justify-between gap-2 text-[11px]">
                <span className={`font-semibold ${headingColor}`}>{lang.name}</span>
                <span className={mutedColor}>{lang.proficiency}</span>
              </div>
            ))}
          </div>
        );
      }

      case 'references': {
        if (resume.referencesOnRequest && resume.references.length === 0) {
          return (
            <p className={`text-[11px] italic ${mutedColor}`}>
              Professional references available upon request.
            </p>
          );
        }
        if (resume.references.length === 0) return null;
        return (
          <div className="grid grid-cols-2 gap-3">
            {resume.references.map((ref) => (
              <div key={ref.id} className="text-[10.5px]">
                <p className={`font-semibold ${headingColor}`}>{ref.name}</p>
                <p className={mutedColor}>
                  {ref.title} · {ref.company}
                </p>
                <p className={mutedColor}>{ref.email}</p>
              </div>
            ))}
          </div>
        );
      }
      default:
        return null;
    }
  };

  const SECTION_TITLES = {
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills & Capabilities',
    projects: 'Selected Projects',
    certifications: 'Certifications',
    languages: 'Languages',
    references: 'References',
  };

  if (resume.templateId === 'creative') {
    const sidebarKeys = ['skills', 'languages', 'certifications'];
    const mainOrder = sectionOrder.filter((k) => !sidebarKeys.includes(k));
    const sideOrder = sectionOrder.filter((k) => sidebarKeys.includes(k));

    return (
      <div
        className={`w-[794px] min-h-[1123px] bg-white text-slate-900 shadow-lg flex overflow-hidden print-only-sheet ${fontClass} ${className}`}
      >
        <aside
          className="w-[252px] shrink-0 p-8 text-white flex flex-col justify-between"
          style={{ backgroundColor: accent }}
        >
          <div>
            <div className="pb-6 border-b border-white/20">
              <h1 className="text-[22px] font-bold leading-tight tracking-tight text-white">
                {personal.fullName || 'Your Name'}
              </h1>
              <p className="mt-1.5 text-[12px] font-medium text-white/85">
                {personal.jobTitle || 'Role Title'}
              </p>
            </div>

            <div className="mt-6 space-y-2 text-[10.5px] text-white/85">
              {personal.email && (
                <div className="flex items-center gap-2 break-all">
                  <Mail className="h-3 w-3 shrink-0 text-white/70" />
                  <span>{personal.email}</span>
                </div>
              )}
              {personal.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3 shrink-0 text-white/70" />
                  <span>{personal.phone}</span>
                </div>
              )}
              {personal.location && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 shrink-0 text-white/70" />
                  <span>{personal.location}</span>
                </div>
              )}
              {personal.website && (
                <div className="flex items-center gap-2 break-all">
                  <Globe className="h-3 w-3 shrink-0 text-white/70" />
                  <span>{personal.website}</span>
                </div>
              )}
              {personal.linkedin && (
                <div className="flex items-center gap-2 break-all">
                  <Linkedin className="h-3 w-3 shrink-0 text-white/70" />
                  <span>{personal.linkedin}</span>
                </div>
              )}
            </div>

            <div className="mt-8 space-y-6">
              {sideOrder.map((key) => {
                const body = renderSectionContent(key, true, true);
                if (!body) return null;
                return (
                  <section key={key}>
                    <h3 className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                      {SECTION_TITLES[key]}
                    </h3>
                    {body}
                  </section>
                );
              })}
            </div>
          </div>
        </aside>

        <main className="flex-1 p-9">
          {summary && (
            <section className="mb-7">
              <h3
                className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em]"
                style={{ color: accent }}
              >
                Profile
              </h3>
              <p className="text-[11.5px] leading-[1.58] text-slate-700">{summary}</p>
            </section>
          )}

          <div className="space-y-6">
            {mainOrder.map((key) => {
              const body = renderSectionContent(key, false, false);
              if (!body) return null;
              return (
                <section key={key}>
                  <h3
                    className="mb-2.5 pb-1 border-b border-slate-200 text-[11px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: accent }}
                  >
                    {SECTION_TITLES[key]}
                  </h3>
                  {body}
                </section>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  if (resume.templateId === 'minimal') {
    return (
      <div
        className={`w-[794px] min-h-[1123px] bg-white text-slate-900 p-12 shadow-lg print-only-sheet ${fontClass} ${className}`}
      >
        <header className="pb-6 border-b border-slate-200 flex items-end justify-between gap-6">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-slate-900 leading-none">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="mt-2 text-[13px] font-medium" style={{ color: accent }}>
              {personal.jobTitle || 'Role Title'}
            </p>
          </div>
          <div className="text-right text-[10.5px] text-slate-500 space-y-0.5">
            {personal.email && <p>{personal.email}</p>}
            {personal.phone && <p>{personal.phone}</p>}
            <p>{[personal.location, personal.website].filter(Boolean).join(' · ')}</p>
          </div>
        </header>

        <div className="mt-7 space-y-6">
          {summary && (
            <section className="grid grid-cols-[130px_1fr] gap-6">
              <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400 pt-0.5">
                Summary
              </h3>
              <p className="text-[11.5px] leading-[1.6] text-slate-700">{summary}</p>
            </section>
          )}

          {sectionOrder.map((key) => {
            const body = renderSectionContent(key);
            if (!body) return null;
            return (
              <section
                key={key}
                className="grid grid-cols-[130px_1fr] gap-6 pt-5 border-t border-slate-100"
              >
                <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400 pt-0.5">
                  {SECTION_TITLES[key]}
                </h3>
                <div>{body}</div>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  if (resume.templateId === 'executive') {
    return (
      <div
        className={`w-[794px] min-h-[1123px] bg-white text-slate-900 px-12 py-11 shadow-lg print-only-sheet ${fontClass} ${className}`}
      >
        <header className="text-center pb-5 border-b-2" style={{ borderColor: accent }}>
          <h1 className="text-[28px] font-bold tracking-tight text-slate-900">
            {personal.fullName || 'Your Name'}
          </h1>
          <p
            className="mt-1 text-[13px] font-medium uppercase tracking-[0.12em]"
            style={{ color: accent }}
          >
            {personal.jobTitle || 'Executive Title'}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10.5px] text-slate-600">
            {[personal.location, personal.email, personal.phone, personal.linkedin, personal.website]
              .filter(Boolean)
              .map((val, idx, arr) => (
                <React.Fragment key={idx}>
                  <span>{val}</span>
                  {idx < arr.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
          </div>
        </header>

        <div className="mt-6 space-y-5">
          {summary && (
            <section>
              <h3
                className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] border-b border-slate-200 pb-1"
                style={{ color: accent }}
              >
                Executive Profile
              </h3>
              <p className="text-[11.5px] leading-[1.55] text-slate-700">{summary}</p>
            </section>
          )}

          {sectionOrder.map((key) => {
            const body = renderSectionContent(key);
            if (!body) return null;
            return (
              <section key={key}>
                <h3
                  className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] border-b border-slate-200 pb-1"
                  style={{ color: accent }}
                >
                  {SECTION_TITLES[key]}
                </h3>
                {body}
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  if (resume.templateId === 'ats') {
    return (
      <div
        className={`w-[794px] min-h-[1123px] bg-white text-slate-900 px-11 py-10 shadow-lg print-only-sheet ${fontClass} ${className}`}
      >
        <header className="pb-4 border-b border-slate-900">
          <h1 className="text-[24px] font-bold text-slate-950">
            {personal.fullName || 'Your Name'}
          </h1>
          <p className="mt-0.5 text-[13px] font-semibold text-slate-700">
            {personal.jobTitle || 'Target Role'}
          </p>
          <p className="mt-2 text-[10.5px] text-slate-600">
            {[personal.email, personal.phone, personal.location, personal.linkedin, personal.website]
              .filter(Boolean)
              .join('  |  ')}
          </p>
        </header>

        <div className="mt-5 space-y-4.5">
          {summary && (
            <section>
              <h3 className="mb-1.5 text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                Professional Summary
              </h3>
              <p className="text-[11px] leading-[1.52] text-slate-800">{summary}</p>
            </section>
          )}

          {sectionOrder.map((key) => {
            const body = renderSectionContent(key);
            if (!body) return null;
            return (
              <section key={key}>
                <h3 className="mb-2 text-[11.5px] font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5">
                  {SECTION_TITLES[key]}
                </h3>
                {body}
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-[794px] min-h-[1123px] bg-white text-slate-900 shadow-lg overflow-hidden print-only-sheet ${fontClass} ${className}`}
    >
      <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />
      <div className="px-11 py-9">
        <header className="flex items-start justify-between gap-6 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-[27px] font-extrabold tracking-tight text-slate-900 leading-tight">
              {personal.fullName || 'Your Name'}
            </h1>
            <p className="mt-1 text-[13.5px] font-semibold" style={{ color: accent }}>
              {personal.jobTitle || 'Role Title'}
            </p>
          </div>
          <div className="text-right text-[10.5px] text-slate-600 space-y-1 shrink-0">
            {personal.email && <p>{personal.email}</p>}
            {personal.phone && <p>{personal.phone}</p>}
            {personal.location && <p>{personal.location}</p>}
            {(personal.website || personal.linkedin) && (
              <p className="text-slate-500">
                {[personal.website, personal.linkedin].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>
        </header>

        <div className="mt-6 space-y-5.5">
          {summary && (
            <section>
              <h3
                className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em]"
                style={{ color: accent }}
              >
                Profile Summary
              </h3>
              <p className="text-[11.5px] leading-[1.58] text-slate-700">{summary}</p>
            </section>
          )}

          {sectionOrder.map((key) => {
            const body = renderSectionContent(key);
            if (!body) return null;
            return (
              <section key={key}>
                <div className="mb-2.5 flex items-center gap-3">
                  <h3
                    className="text-[10.5px] font-bold uppercase tracking-[0.14em] shrink-0"
                    style={{ color: accent }}
                  >
                    {SECTION_TITLES[key]}
                  </h3>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>
                {body}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
