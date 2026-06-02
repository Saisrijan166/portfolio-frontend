import React, { useState } from 'react';
import type { PortfolioData } from '../shared/types';
import { ThemeToggle } from '../shared/ThemeToggle';
import { useTemplateTheme } from '../shared/useTemplateTheme';

interface Props {
  data: PortfolioData;
  isPreview?: boolean;
}

export default function EditorialScroll({ data, isPreview }: Props) {
  const { theme, toggleTheme } = useTemplateTheme('editorial-scroll-theme');
  const [activeSection, setActiveSection] = useState(0);

  const isDark = theme === 'dark';
  const bgMain = isDark ? 'bg-[#0f0f0f]' : 'bg-[#f4f4f0]';
  const bgSide = isDark ? 'bg-[#151515]' : 'bg-[#ebebe5]';
  const textMain = isDark ? 'text-[#e5e5e5]' : 'text-[#1a1a1a]';
  const textMuted = isDark ? 'text-[#8a8a8a]' : 'text-[#6a6a6a]';
  const accent = isDark ? 'text-[#f5d061]' : 'text-[#c63d2f]';
  const hoverAccent = isDark ? 'hover:text-[#f5d061]' : 'hover:text-[#c63d2f]';
  const borderCol = isDark ? 'border-[#333]' : 'border-[#ccc]';

  const sections = [
    { id: 'about', label: '01 / About', hasData: !!data.about?.bio },
    { id: 'experience', label: '02 / Experience', hasData: data.experience.length > 0 },
    { id: 'education', label: '03 / Education', hasData: data.education.length > 0 },
    { id: 'skills', label: '04 / Skills', hasData: data.skills.length > 0 },
    { id: 'certifications', label: '05 / Certifications', hasData: data.certifications.length > 0 },
    { id: 'projects', label: '06 / Projects', hasData: data.projects.length > 0 },
    { id: 'contact', label: '07 / Contact', hasData: !!data.contact || !!data.resume },
  ];

  const visibleSections = sections.filter(s => s.hasData || isPreview);

  const SectionPlaceholder = ({ title, desc }: { title: string, desc: string }) => (
    <div className={`p-6 md:p-12 border-2 border-dashed ${borderCol} opacity-50`}>
      <h3 className="text-sm uppercase tracking-widest font-bold mb-2">{title}</h3>
      <p className="italic">{desc}</p>
    </div>
  );

  return (
    <div className={`min-h-screen flex flex-col md:flex-row ${bgMain} ${textMain} font-serif`} data-theme={theme}>
      <ThemeToggle theme={theme} onToggle={toggleTheme} className="z-50" />
      
      {/* Sticky Left Sidebar */}
      <aside className={`w-full md:w-[35%] lg:w-[30%] md:h-screen md:sticky md:top-0 ${bgSide} border-b md:border-b-0 md:border-r ${borderCol} flex flex-col justify-between p-6 md:p-10 z-10`}>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-none mb-4">
            {data.identity.name}
          </h1>
          <h2 className={`text-xl md:text-2xl italic ${textMuted}`}>
            {data.identity.roleTitle}
          </h2>
          
          <nav className="mt-12 hidden md:block">
            <ul className="space-y-4">
              {visibleSections.map((sec, idx) => (
                <li key={sec.id}>
                  <a 
                    href={`#${sec.id}`}
                    className={`text-sm uppercase tracking-[0.2em] transition-colors ${hoverAccent}`}
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        
        <div className="hidden md:block">
          <div className={`w-12 h-1 ${isDark ? 'bg-[#f5d061]' : 'bg-[#c63d2f]'} mb-6`} />
          <p className={`text-xs uppercase tracking-widest ${textMuted}`}>
            © {new Date().getFullYear()} Editorial Edition
          </p>
        </div>
      </aside>

      {/* Scrollable Right Content */}
      <main className="flex-1 overflow-x-hidden">
        {/* About */}
        {(data.about?.bio || isPreview) && (
          <section id="about" className={`p-6 md:p-12 lg:p-20 border-b ${borderCol}`}>
            <h3 className={`text-sm uppercase tracking-widest font-bold mb-8 ${accent}`}>01 / About</h3>
            {data.about?.bio ? (
              <p className="text-xl md:text-3xl leading-relaxed md:leading-loose">
                {data.about.bio}
              </p>
            ) : (
              <SectionPlaceholder title="About" desc="Empty about data. Update in admin." />
            )}
          </section>
        )}

        {/* Experience */}
        {(data.experience.length > 0 || isPreview) && (
          <section id="experience" className={`p-6 md:p-12 lg:p-20 border-b ${borderCol}`}>
            <h3 className={`text-sm uppercase tracking-widest font-bold mb-12 ${accent}`}>02 / Experience</h3>
            {data.experience.length > 0 ? (
              <div className="space-y-16">
                {data.experience.map((exp, i) => (
                  <article key={i} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                    <div className="md:col-span-3">
                      <p className={`text-sm font-bold uppercase tracking-widest ${textMuted}`}>{exp.duration}</p>
                    </div>
                    <div className="md:col-span-9">
                      <h4 className="text-2xl md:text-3xl font-bold mb-2">{exp.roleTitle}</h4>
                      <h5 className={`text-lg italic mb-6 ${accent}`}>{exp.company}</h5>
                      <div className={`space-y-3 text-base md:text-lg opacity-90 leading-relaxed`}>
                        {exp.responsibilities.map((r, idx) => (
                          <p key={idx}>{r}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <SectionPlaceholder title="Experience" desc="Empty experience data." />
            )}
          </section>
        )}

        {/* Education */}
        {(data.education.length > 0 || isPreview) && (
          <section id="education" className={`p-6 md:p-12 lg:p-20 border-b ${borderCol}`}>
            <h3 className={`text-sm uppercase tracking-widest font-bold mb-12 ${accent}`}>03 / Education</h3>
            {data.education.length > 0 ? (
              <div className="space-y-12">
                {data.education.map((edu, i) => (
                  <article key={i} className="flex flex-col md:flex-row gap-4 md:gap-12">
                    <div className="w-32 shrink-0">
                      <p className={`text-sm font-bold uppercase tracking-widest ${textMuted}`}>{edu.duration}</p>
                    </div>
                    <div>
                      <h4 className="text-xl md:text-2xl font-bold mb-1">{edu.degree || edu.roleTitle}</h4>
                      <h5 className={`text-base italic mb-2 ${accent}`}>{edu.institute || edu.company}</h5>
                      {(edu.scoreLabel || edu.location) && (
                        <div className={`text-sm ${textMuted}`}>
                          {edu.scoreLabel && edu.scoreValue && <span className="mr-4">{edu.scoreLabel}: {edu.scoreValue}</span>}
                          {edu.location && <span>{edu.location}</span>}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <SectionPlaceholder title="Education" desc="Empty education data." />
            )}
          </section>
        )}

        {/* Skills */}
        {(data.skills.length > 0 || isPreview) && (
          <section id="skills" className={`p-6 md:p-12 lg:p-20 border-b ${borderCol}`}>
            <h3 className={`text-sm uppercase tracking-widest font-bold mb-12 ${accent}`}>04 / Skills</h3>
            {data.skills.length > 0 ? (
              <div className="flex flex-wrap gap-3">
                {data.skills.map((skill, i) => (
                  <span key={i} className={`px-4 py-2 border ${borderCol} text-sm uppercase tracking-wider`}>
                    {skill.name}
                  </span>
                ))}
              </div>
            ) : (
              <SectionPlaceholder title="Skills" desc="Empty skills data." />
            )}
          </section>
        )}

        {/* Certifications */}
        {(data.certifications.length > 0 || isPreview) && (
          <section id="certifications" className={`p-6 md:p-12 lg:p-20 border-b ${borderCol}`}>
            <h3 className={`text-sm uppercase tracking-widest font-bold mb-12 ${accent}`}>05 / Certifications</h3>
            {data.certifications.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.certifications.map((cert, i) => (
                  <article key={i} className={`p-6 border ${borderCol}`}>
                    <h4 className="text-lg md:text-xl font-bold mb-2">{cert.title}</h4>
                    <p className={`text-sm uppercase tracking-widest ${textMuted}`}>{cert.issuer} — {cert.issuedOn}</p>
                  </article>
                ))}
              </div>
            ) : (
              <SectionPlaceholder title="Certifications" desc="Empty certifications data." />
            )}
          </section>
        )}

        {/* Projects */}
        {(data.projects.length > 0 || isPreview) && (
          <section id="projects" className={`p-6 md:p-12 lg:p-20 border-b ${borderCol}`}>
            <h3 className={`text-sm uppercase tracking-widest font-bold mb-12 ${accent}`}>06 / Projects</h3>
            {data.projects.length > 0 ? (
              <div className="space-y-20">
                {data.projects.map((proj, i) => (
                  <article key={i} className="group">
                    <div className="flex justify-between items-end mb-6 border-b border-dashed border-current pb-2 opacity-50 group-hover:opacity-100 transition-opacity">
                      <h4 className="text-2xl md:text-4xl font-bold">{(proj.liveLink || proj.sourceLink) ? <a href={(proj.liveLink || proj.sourceLink)} target="_blank" rel="noreferrer" className="hover:underline">{proj.name} ↗</a> : proj.name}</h4>
                      <span className="text-sm font-bold tracking-widest">{proj.year}</span>
                    </div>
                    <p className="text-lg md:text-xl leading-relaxed mb-6 opacity-90">{proj.overview}</p>
                    {proj.techStack && (
                      <div className="flex flex-wrap gap-2">
                        {proj.techStack.map((tag: string, j: number) => (
                          <span key={j} className={`text-xs uppercase font-bold tracking-wider ${textMuted}`}>
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <SectionPlaceholder title="Projects" desc="Empty projects data." />
            )}
          </section>
        )}

        {/* Contact & Resume */}
        {(data.contact || data.resume || isPreview) && (
          <section id="contact" className={`p-6 md:p-12 lg:p-20`}>
            <h3 className={`text-sm uppercase tracking-widest font-bold mb-12 ${accent}`}>07 / Contact</h3>
            {data.contact || data.resume ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {data.contact && (
                  <div>
                    <h4 className="text-lg font-bold uppercase mb-4">Contact Info</h4>
                    <div className="space-y-2">
                      {data.contact.primaryEmail && <p className="text-lg"><a href={`mailto:${data.contact.primaryEmail}`} className="hover:underline">{data.contact.primaryEmail}</a></p>}
                      {(data.contact.professionalLinks?.find(l => l.label.toLowerCase() === 'github')?.url) && <p className="text-lg"><a href={(data.contact.professionalLinks?.find(l => l.label.toLowerCase() === 'github')?.url)} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a></p>}
                      {(data.contact.professionalLinks?.find(l => l.label.toLowerCase() === 'linkedin')?.url) && <p className="text-lg"><a href={(data.contact.professionalLinks?.find(l => l.label.toLowerCase() === 'linkedin')?.url)} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a></p>}
                    </div>
                  </div>
                )}
                {data.resume && (
                  <div>
                    <h4 className="text-lg font-bold uppercase mb-4">Resume</h4>
                    <a 
                      href={data.resume.resumeUrl} 
                      target="_blank" 
                      rel="noreferrer" 
                      className={`inline-block px-8 py-4 border-2 ${borderCol} hover:bg-current ${isDark ? 'hover:text-black' : 'hover:text-white'} transition-colors font-bold uppercase tracking-widest`}
                    >
                      View Resume
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <SectionPlaceholder title="Contact" desc="Empty contact data." />
            )}
          </section>
        )}
      </main>
    </div>
  );
}
