import React from 'react';
import type { PortfolioData } from '../types';

interface Props {
  data: PortfolioData;
  spreadIndex: number;
}

export default function PageRight({ data, spreadIndex }: Props) {
  switch (spreadIndex) {
    case 0: // Title Page Right
      return (
        <div className="w-full h-full flex flex-col items-center pt-[80px] overflow-y-auto overflow-hidden">
          <h1 className="text-[26px] sm:text-[38px] font-bold font-serif text-center mb-6">
            {data.identity.name}
          </h1>
          <div className="w-[60px] h-[1px] bg-current opacity-30 mb-6" />
          <div className="text-[14px] sm:text-[18px] italic font-serif opacity-70 text-center mb-auto">
            {data.identity.roleTitle}
          </div>
          <div className="flex flex-col items-center gap-2 pb-4">
            <div className="text-[11px] uppercase tracking-widest font-serif opacity-60">
              A PORTFOLIO
            </div>
            <div className="text-[10px] opacity-40">✦</div>
            <div className="text-[10px] opacity-60">{new Date().getFullYear()}</div>
          </div>
        </div>
      );
    case 1: // Identity Block
      return (
        <div className="w-full h-full flex flex-col items-center justify-center overflow-y-auto overflow-hidden">
          <div className="flex items-center w-full max-w-[200px] mb-8 mt-4">
            <div className="flex-1 h-[1px] bg-current opacity-20" />
            <div className="mx-4 text-[13px] font-variant-small-caps opacity-80 whitespace-nowrap">
              Curriculum Vitae
            </div>
            <div className="flex-1 h-[1px] bg-current opacity-20" />
          </div>
          
          <div className="text-[22px] font-bold font-serif mb-2 text-center">
            {data.identity.name}
          </div>
          <div className="text-[16px] italic font-serif opacity-60 text-center mb-8">
            {data.identity.roleTitle}
          </div>
          
          <div className="w-[40px] h-[1px] bg-current opacity-20 mb-8" />
          
          <div className="flex flex-col gap-4 text-center w-full pb-8">
            {data.contact?.primaryEmail && (
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-variant-small-caps opacity-50">Email</span>
                <span className="text-[13px] font-serif">{data.contact.primaryEmail}</span>
              </div>
            )}
            {data.contact?.socialLinks?.find(l => l.label.toLowerCase() === 'github')?.url && (
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-variant-small-caps opacity-50">GitHub</span>
                <span className="text-[13px] font-serif">{data.contact.socialLinks.find(l => l.label.toLowerCase() === 'github')!.url.replace('https://', '')}</span>
              </div>
            )}
            {data.contact?.socialLinks?.find(l => l.label.toLowerCase() === 'linkedin')?.url && (
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-variant-small-caps opacity-50">LinkedIn</span>
                <span className="text-[13px] font-serif">{data.contact.socialLinks.find(l => l.label.toLowerCase() === 'linkedin')!.url.replace('https://', '').replace('www.', '')}</span>
              </div>
            )}
            {data.identity.location && (
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-variant-small-caps opacity-50">Location</span>
                <span className="text-[13px] font-serif">{data.identity.location}</span>
              </div>
            )}
          </div>
        </div>
      );
    case 2: // Rest of Experience
      const remainingExp = data.experience.slice(1);
      
      if (remainingExp.length === 0 && data.experience.length > 0 && data.experience[0].responsibilities?.length) {
        return (
          <div className="w-full h-full flex items-center justify-center text-center px-8 relative overflow-hidden">
            <span className="absolute top-1/4 left-4 text-[60px] font-serif opacity-10">"</span>
            <div className="text-[18px] sm:text-[24px] italic font-serif leading-[1.6]">
              {data.experience[0].responsibilities[0]}
            </div>
            <span className="absolute bottom-1/4 right-4 text-[60px] font-serif opacity-10">"</span>
          </div>
        );
      }
      
      return (
        <div className="w-full h-full flex flex-col pt-12 overflow-hidden">
          <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-6">
            {remainingExp.map((exp: any, idx: number) => (
              <div key={idx} className="flex flex-col gap-4">
                {idx > 0 && <hr className="border-t border-current opacity-10" />}
                <div>
                  <div className="text-[18px] font-bold font-serif">{exp.roleTitle}</div>
                  <div className="text-[14px] italic opacity-80">{exp.company}</div>
                  <div className="text-[11px] font-variant-small-caps opacity-60">
                    {exp.duration}
                  </div>
                </div>
                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <ol className="list-decimal pl-4 text-[13px] leading-[1.6] font-serif space-y-1 opacity-90">
                    {exp.responsibilities.slice(0, 2).map((desc: string, i: number) => (
                      <li key={i}>{desc}</li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    case 3: // Certifications
      if (data.certifications.length === 0) {
        return (
          <div className="w-full h-full flex flex-col items-center justify-center text-center px-8 relative overflow-hidden">
            <h3 className="text-[20px] font-serif font-bold mb-8">Achievements</h3>
            <div className="text-[28px] italic font-serif leading-[1.4] opacity-80">
              {data.education.length} {data.education.length === 1 ? 'Degree' : 'Degrees'} of Continuous Learning
            </div>
          </div>
        );
      }
      return (
        <div className="w-full h-full flex flex-col pt-12 overflow-hidden">
          <h2 className="text-[20px] font-bold font-serif mb-6">Certifications</h2>
          <div className="flex flex-col gap-4 flex-1 overflow-y-auto pr-2 pb-8">
            {data.certifications.map((cert: any, idx: number) => (
              <div key={idx} className="flex flex-col gap-1">
                <div className="text-[14px] font-bold font-serif">{cert.title}</div>
                <div className="text-[12px] italic opacity-60">
                  {cert.issuer} {cert.issuedOn ? `(${cert.issuedOn})` : ''}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 4: // Skill Constellation
      return (
        <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
          <svg className="w-full h-full absolute inset-0 opacity-20" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <line x1="20" y1="30" x2="50" y2="50" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="80" y2="40" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="60" y2="80" stroke="currentColor" strokeWidth="0.5" />
            <line x1="20" y1="30" x2="40" y2="70" stroke="currentColor" strokeWidth="0.5" />
            <line x1="40" y1="70" x2="60" y2="80" stroke="currentColor" strokeWidth="0.5" />
          </svg>
          <div className="absolute top-[30%] left-[20%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-[20px] h-[20px] rounded-full border border-current opacity-40 mb-1" />
            <div className="text-[10px] font-serif">{data.skills[0]?.name || 'Skill 1'}</div>
          </div>
          <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-[24px] h-[24px] rounded-full border border-current opacity-40 mb-1" />
            <div className="text-[10px] font-serif">{data.skills[1]?.name || 'Skill 2'}</div>
          </div>
          <div className="absolute top-[40%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-[16px] h-[16px] rounded-full border border-current opacity-40 mb-1" />
            <div className="text-[10px] font-serif">{data.skills[2]?.name || 'Skill 3'}</div>
          </div>
          <div className="absolute top-[70%] left-[40%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-[18px] h-[18px] rounded-full border border-current opacity-40 mb-1" />
            <div className="text-[10px] font-serif">{data.skills[3]?.name || 'Skill 4'}</div>
          </div>
          <div className="absolute top-[80%] left-[60%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-[16px] h-[16px] rounded-full border border-current opacity-40 mb-1" />
            <div className="text-[10px] font-serif">{data.skills[4]?.name || 'Skill 5'}</div>
          </div>
        </div>
      );
    case 5: // Rest of Projects
      const remainingProj = data.projects.filter(p => !p.research).slice(2);
      const researchPapers = data.projects.filter(p => p.research);
      if (remainingProj.length === 0 && researchPapers.length === 0 && data.projects.length > 0) {
        return (
          <div className="w-full h-full flex items-center justify-center px-8 relative overflow-hidden">
            <div className="text-[20px] italic font-serif leading-[1.6] text-center opacity-90 border-l-2 pl-6 py-2 border-current">
              {data.projects[0].overview}
            </div>
          </div>
        );
      }
      return (
        <div className="w-full h-full flex flex-col pt-12 overflow-hidden">
          <div className="flex flex-col gap-8 flex-1 overflow-y-auto pr-2 pb-8">
            {remainingProj.slice(0, 3).map((proj: any, idx: number) => (
              <div key={idx} className="flex flex-col gap-2">
                <div className="text-[16px] font-bold font-serif border-b border-current opacity-80 pb-1 inline-block w-fit">
                  {proj.name}
                </div>
                <div className="text-[11px] font-variant-small-caps opacity-60">
                  {proj.year || ''}
                </div>
                <div className="text-[13px] text-justify font-serif">
                  {proj.overview}
                </div>
                <div className="text-[10px] mt-1 opacity-70">
                  <span className="align-super text-[8px] mr-0.5">†</span>
                  {proj.techStack?.join(', ')}
                </div>
              </div>
            ))}
            {researchPapers.length > 0 && (
              <div className="flex flex-col gap-8 pt-4 border-t border-current border-dashed opacity-80">
                <h2 className="text-[20px] font-bold font-serif mb-2">Research Papers</h2>
                {researchPapers.slice(0, 2).map((proj: any, idx: number) => (
                  <div key={`res-${idx}`} className="flex flex-col gap-2">
                    <div className="text-[16px] font-bold font-serif border-b border-current opacity-80 pb-1 inline-block w-fit">
                      {proj.name}
                    </div>
                    <div className="text-[11px] font-variant-small-caps opacity-60">
                      {proj.year || ''}
                    </div>
                    <div className="text-[13px] text-justify font-serif">
                      {proj.overview}
                    </div>
                    <div className="text-[10px] mt-1 opacity-70">
                      <span className="align-super text-[8px] mr-0.5">†</span>
                      {proj.techStack?.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    case 6: // Colophon
      return (
        <div className="w-full h-full flex flex-col items-center justify-center text-center relative pt-12 pb-16 overflow-hidden">
          <div className="flex flex-col items-center gap-1">
            <div className="text-[13px] font-serif opacity-80">This portfolio was composed by</div>
            <div className="text-[16px] font-bold font-serif mt-1">{data.identity.name}</div>
            <div className="text-[14px] italic font-serif opacity-70">{data.identity.roleTitle}</div>
            <div className="text-[12px] opacity-60 mt-4">{new Date().getFullYear()}</div>
          </div>
          
          <div className="text-[14px] opacity-40 my-8">— ✦ —</div>
          
          <div className="text-[10px] opacity-50 font-sans tracking-wide">
            Built with React · Portfoliooss
          </div>
          
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div 
              className="w-[32px] h-[32px] flex items-center justify-center bg-current text-white dark:text-black"
              style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }}
            >
              <span className="text-[12px] font-bold font-serif">
                {data.identity.name?.split(' ').map((n: string) => n[0]).join('') || 'P'}
              </span>
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}
