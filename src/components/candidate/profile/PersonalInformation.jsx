import React from 'react';

export default function PersonalInformation({ data, errors, onChange, isEditMode }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  return (
    <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/30 backdrop-blur-md border border-border/50 space-y-6">
      <div>
        <h3 className="text-lg font-bold text-foreground">Personal Information</h3>
        <p className="text-xs text-foreground/50 mt-1">Manage your basic contact info and details.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* First Name */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-foreground/80">First Name <span className="text-destructive">*</span></label>
          <input
            type="text"
            name="firstName"
            value={data.firstName || ''}
            onChange={handleInputChange}
            className={`w-full bg-surface-strong/30 border ${
              errors.firstName ? 'border-destructive' : 'border-border/50'
            } rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
            placeholder="John"
            disabled={!isEditMode}
          />
          {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
        </div>

        {/* Last Name */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-foreground/80">Last Name <span className="text-destructive">*</span></label>
          <input
            type="text"
            name="lastName"
            value={data.lastName || ''}
            onChange={handleInputChange}
            className={`w-full bg-surface-strong/30 border ${
              errors.lastName ? 'border-destructive' : 'border-border/50'
            } rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
            placeholder="Doe"
            disabled={!isEditMode}
          />
          {errors.lastName && <p className="text-xs text-destructive">{errors.lastName}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Phone */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-foreground/80">Phone Number <span className="text-destructive">*</span></label>
          <input
            type="tel"
            name="phone"
            value={data.phone || ''}
            onChange={handleInputChange}
            className={`w-full bg-surface-strong/30 border ${
              errors.phone ? 'border-destructive' : 'border-border/50'
            } rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
            placeholder="+1 (555) 000-0000"
            disabled={!isEditMode}
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
        </div>

        {/* Current Location */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-foreground/80">Current Location <span className="text-destructive">*</span></label>
          <input
            type="text"
            name="currentLocation"
            value={data.currentLocation || ''}
            onChange={handleInputChange}
            className={`w-full bg-surface-strong/30 border ${
              errors.currentLocation ? 'border-destructive' : 'border-border/50'
            } rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed`}
            placeholder="New York, NY"
            disabled={!isEditMode}
          />
          {errors.currentLocation && <p className="text-xs text-destructive">{errors.currentLocation}</p>}
        </div>
      </div>

      {/* Email (Read-Only) */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-foreground/50">Primary Email (Registered)</label>
        <input
          type="email"
          value={data.email || ''}
          disabled
          className="w-full bg-surface-strong/10 border border-border/30 rounded-xl px-4 py-2.5 text-sm text-foreground/45 cursor-not-allowed select-none"
        />
        <p className="text-[10px] text-foreground/40 italic">Registered email cannot be changed.</p>
      </div>
    </div>
  );
}
