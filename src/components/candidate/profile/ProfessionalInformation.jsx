import React from 'react';

export default function ProfessionalInformation({ data, errors, onChange, isEditMode }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  return (
    <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/30 backdrop-blur-md border border-border/50 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-foreground">Professional Information</h3>
        <p className="text-xs text-foreground/50 mt-1">Add your career qualifications, experience, and salary requirements.</p>
      </div>

      <div className="space-y-6">
        {/* Highest Qualification */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-foreground/80">Highest Qualification <span className="text-destructive">*</span></label>
          <input
            type="text"
            name="highestQualification"
            value={data.highestQualification || ''}
            onChange={handleInputChange}
            className={`w-full bg-surface-strong/30 border ${
              errors.highestQualification ? 'border-destructive' : 'border-border/50'
            } rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
            placeholder="e.g. Bachelor of Science in Computer Science"
            disabled={!isEditMode}
          />
          {errors.highestQualification && <p className="text-xs text-destructive">{errors.highestQualification}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Experience Years */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-foreground/80">Years of Experience <span className="text-destructive">*</span></label>
            <input
              type="text"
              name="experience"
              value={data.experience !== undefined ? data.experience : ''}
              onChange={handleInputChange}
              className={`w-full bg-surface-strong/30 border ${
                errors.experience ? 'border-destructive' : 'border-border/50'
              } rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
              placeholder="e.g. 3.5"
              disabled={!isEditMode}
            />
            {errors.experience && <p className="text-xs text-destructive">{errors.experience}</p>}
          </div>

          {/* Expected Salary */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-foreground/80">Expected Salary (Annual, USD) <span className="text-destructive">*</span></label>
            <input
              type="text"
              name="expectedSalary"
              value={data.expectedSalary !== undefined ? data.expectedSalary : ''}
              onChange={handleInputChange}
              className={`w-full bg-surface-strong/30 border ${
                errors.expectedSalary ? 'border-destructive' : 'border-border/50'
              } rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
              placeholder="e.g. 95000"
              disabled={!isEditMode}
            />
            {errors.expectedSalary && <p className="text-xs text-destructive">{errors.expectedSalary}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
