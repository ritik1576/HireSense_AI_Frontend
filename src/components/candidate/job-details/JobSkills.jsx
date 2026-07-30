import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function JobSkills({ job }) {
  const { JobSkills: skillsArr, skills } = job;
  const displaySkills = skillsArr || skills;

  if (!displaySkills || displaySkills.length === 0) return null;

  return (
    <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/40 border border-border/40 fade-up">
      <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
        <Sparkles size={20} className="text-amber-500" />
        Required Skills
      </h3>
      
      <div className="flex flex-wrap gap-2.5">
        {displaySkills.map((skillObj, index) => {
          // Handle different formats if skill string or object
          const skillName = typeof skillObj === 'string' ? skillObj : (skillObj.skill_name || skillObj.name || 'Unknown Skill');
          const isRequired = typeof skillObj === 'string' ? true : (skillObj.is_required !== false);

          return (
            <span 
              key={index} 
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border ${
                isRequired 
                  ? 'bg-amber-500/5 border-amber-500/20 text-amber-700' 
                  : 'bg-surface border-border/50 text-foreground/70'
              }`}
            >
              <CheckCircle2 size={14} className={isRequired ? 'text-amber-500' : 'text-foreground/40'} />
              {skillName}
            </span>
          );
        })}
      </div>
    </div>
  );
}
