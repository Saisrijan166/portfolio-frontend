import React from 'react';
import type { PortfolioData } from '../types';

interface Props {
  data: PortfolioData;
  spreadIndex: number;
}

export default function PageLeft({ data, spreadIndex }: Props) {
  switch (spreadIndex) {
    case 0: // Title Page Left
      return (
        <div className="w-full h-full flex items-center justify-center pointer-events-none select-none">
          <div className="text-[60px] opacity-5 -rotate-12 whitespace-nowrap overflow-hidden">
            {data.identity.name}
          </div>
        </div>
      );
    case 1: // About
      return (
        <div className="w-full h-full flex flex-col">
          <div className="text-[15px] leading-[1.9] text-justify font-serif">
            {data.about?.bio && data.about.bio.length > 0 ? (
              <>
                <span className="float-left text-[80px] leading-[0.8] mr-2 -mb-2 font-serif">
                  {data.about.bio[0]}
                </span>
                {data.about.bio.slice(1)}
              </>
            ) : null}
          </div>
        </div>
      );
    case 2: // Experience
      return (
        <div className="w-full h-full flex flex-col relative">
          <div className="absolute top-0 right-0 text-[72px] font-light opacity-15 font-serif leading-none">II</div>
          <h2 className="text-[28px] font-bold font-serif mb-8">Experience</h2>
          {data.experience.length > 0 && (
            <div className="flex flex-col gap-4">
              <div className="text-[20px] font-bold font-serif">{data.experience[0].roleTitle}</div>
              <div className="text-[15px] italic opacity-80">{data.experience[0].company}</div>
              <div className="text-[11px] font-variant-small-caps opacity-60">
                {data.experience[0].duration}
              </div>
              <hr className="border-t border-dashed border-current opacity-20 my-2" />
              <ol className="list-decimal pl-4 text-[14px] leading-[1.8] font-serif space-y-2">
                {data.experience[0].responsibilities?.map((desc: string, i: number) => (
                  <li key={i}>{desc}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
      );
    case 3: // Education
      return (
        <div className="w-full h-full flex flex-col relative">
          <div className="absolute top-0 right-0 text-[72px] font-light opacity-15 font-serif leading-none">III</div>
          <h2 className="text-[28px] font-bold font-serif mb-8">Education</h2>
          <div className="flex flex-col gap-8">
            {data.education.map((edu: any, idx: number) => (
              <div key={idx} className="flex flex-col gap-1">
                <div className="text-[18px] font-bold font-serif">{edu.roleTitle || edu.degree}</div>
                <div className="text-[14px] italic opacity-80">{edu.company || edu.institute}</div>
                <div className="text-[12px] font-variant-small-caps opacity-60">
                  {edu.duration}
                </div>
                {edu.location && <div className="text-[11px] font-variant-small-caps mt-1">{edu.location}</div>}
              </div>
            ))}
          </div>
        </div>
      );
    case 4: // Skills
      return (
        <div className="w-full h-full flex flex-col relative">
          <div className="absolute top-0 right-0 text-[72px] font-light opacity-15 font-serif leading-none">IV</div>
          <h2 className="text-[28px] font-bold font-serif mb-8">Technical Proficiencies</h2>
          <div className="flex flex-col gap-1.5 w-full">
            {data.skills.map((skill: any, idx: number) => (
              <div key={idx} className="flex items-center w-full">
                <div className="flex-1 text-right text-[13px] font-serif pr-4">{skill.name}</div>
                <div className="w-[1px] h-3 bg-current opacity-20" />
                <div className="flex-1 text-left text-[11px] italic opacity-60 pl-4">{skill.domain}</div>
              </div>
            ))}
          </div>
        </div>
      );
    case 5: // Projects
      return (
        <div className="w-full h-full flex flex-col relative">
          <div className="absolute top-0 right-0 text-[72px] font-light opacity-15 font-serif leading-none">V</div>
          <h2 className="text-[28px] font-bold font-serif mb-8">Projects</h2>
          <div className="flex flex-col gap-8">
            {data.projects.slice(0, 2).map((proj: any, idx: number) => (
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
                <div className="text-[10px] mt-2 opacity-70">
                  <span className="align-super text-[8px] mr-0.5">†</span>
                  {proj.techStack?.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case 6: // Contact
      const githubLink = data.contact?.socialLinks?.find((l: any) => l.label.toLowerCase() === 'github')?.url 
        || data.contact?.professionalLinks?.find((l: any) => l.label.toLowerCase() === 'github')?.url;
      const linkedinLink = data.contact?.socialLinks?.find((l: any) => l.label.toLowerCase() === 'linkedin')?.url 
        || data.contact?.professionalLinks?.find((l: any) => l.label.toLowerCase() === 'linkedin')?.url;

      return (
        <div className="w-full h-full flex flex-col relative items-center justify-center text-center">
          <div className="absolute top-0 right-0 text-[72px] font-light opacity-15 font-serif leading-none">VI</div>
          <h2 className="text-[28px] font-bold font-serif mb-12 absolute top-0 left-0">Contact</h2>
          
          <div className="flex flex-col gap-6 items-center w-full max-w-[200px]">
            {data.contact?.primaryEmail && (
              <a href={`mailto:${data.contact.primaryEmail}`} className="text-[18px] font-serif hover:opacity-70 transition-opacity">
                {data.contact.primaryEmail}
              </a>
            )}
            <div className="flex gap-4">
              {githubLink && (
                <a href={githubLink} target="_blank" rel="noreferrer" className="text-[13px] font-variant-small-caps hover:opacity-70 transition-opacity">
                  GitHub
                </a>
              )}
              {linkedinLink && (
                <a href={linkedinLink} target="_blank" rel="noreferrer" className="text-[13px] font-variant-small-caps hover:opacity-70 transition-opacity">
                  LinkedIn
                </a>
              )}
            </div>
            {data.resume?.resumeUrl && (
              <a href={data.resume.resumeUrl} target="_blank" rel="noreferrer" className="mt-8 text-[12px] italic opacity-80 hover:opacity-100 transition-opacity">
                [View full résumé →]
              </a>
            )}
          </div>
        </div>
      );
    default:
      return null;
  }
}
