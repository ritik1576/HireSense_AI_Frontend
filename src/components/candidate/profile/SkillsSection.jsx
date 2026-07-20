import React from 'react';

export default function SkillsSection({ data, errors, onChange, isEditMode }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  return (
    <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/30 backdrop-blur-md border border-border/50 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-foreground">Skills & Tagline</h3>
        <p className="text-xs text-foreground/50 mt-1">Brief headline representing your key skills or expertise.</p>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-semibold text-foreground/80">Headline / Key Skills <span className="text-destructive">*</span></label>
        <textarea
          name="skills"
          value={data.skills || ''}
          onChange={handleInputChange}
          rows={3}
          className={`w-full bg-surface-strong/30 border ${
            errors.skills ? 'border-destructive' : 'border-border/50'
          } rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none disabled:opacity-60 disabled:cursor-not-allowed`}
          placeholder="e.g. React, Node.js, Python, Project Management"
          disabled={!isEditMode}
        />
        {errors.skills && <p className="text-xs text-destructive">{errors.skills}</p>}
        <p className="text-[10px] text-foreground/40 leading-relaxed mt-1">
          Provide a headline or comma-separated list of skills. This helps AI parsing match you with appropriate job listings.
        </p>
      </div>
    </div>
  );
}
