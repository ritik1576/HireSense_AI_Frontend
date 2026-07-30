import React from 'react';
import { DollarSign, MapPin, Clock, GraduationCap, Users, Calendar, Briefcase } from 'lucide-react';

export default function JobOverview({ job }) {
  const {
    salary_min,
    salary_max,
    location,
    experience_required,
    education_required,
    vacancies,
    created_at,
    application_deadline,
    work_mode,
    employment_type
  } = job;

  const formatSalary = (min, max) => {
    if (!min && !max) return 'Not Disclosed';
    if (min && !max) return `$${Number(min).toLocaleString()}+`;
    if (!min && max) return `Up to $${Number(max).toLocaleString()}`;
    return `$${Number(min).toLocaleString()} - $${Number(max).toLocaleString()}`;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  const overviewItems = [
    {
      icon: <DollarSign size={20} className="text-emerald-500" />,
      label: 'Offered Salary',
      value: formatSalary(salary_min, salary_max),
      show: true
    },
    {
      icon: <MapPin size={20} className="text-blue-500" />,
      label: 'Location',
      value: location || 'Remote/Anywhere',
      show: true
    },
    {
      icon: <Briefcase size={20} className="text-amber-500" />,
      label: 'Work Mode',
      value: work_mode || 'Flexible',
      show: true
    },
    {
      icon: <Clock size={20} className="text-primary/80" />,
      label: 'Experience',
      value: experience_required !== null ? `${Number(experience_required)} Years` : 'Not Specified',
      show: true
    },
    {
      icon: <GraduationCap size={20} className="text-purple-500" />,
      label: 'Education',
      value: education_required || 'Not Specified',
      show: true
    },
    {
      icon: <Users size={20} className="text-rose-500" />,
      label: 'Openings',
      value: vacancies || 'Not Specified',
      show: true
    },
    {
      icon: <Calendar size={20} className="text-foreground/50" />,
      label: 'Posted On',
      value: formatDate(created_at),
      show: !!created_at
    },
    {
      icon: <Calendar size={20} className="text-orange-500" />,
      label: 'Deadline',
      value: formatDate(application_deadline),
      show: !!application_deadline
    }
  ];

  return (
    <div className="card-soft rounded-3xl p-6 bg-surface/40 border border-border/40 fade-up">
      <h3 className="font-bold text-foreground mb-5 flex items-center gap-2">
        <Briefcase size={16} className="text-primary" />
        Job Overview
      </h3>
      
      <div className="space-y-4">
        {overviewItems.filter(item => item.show).map((item, index) => (
          <div key={index} className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-surface border border-border/50 flex items-center justify-center shrink-0 shadow-sm">
              {item.icon}
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-foreground/50">
                {item.label}
              </p>
              <p className="text-sm font-medium text-foreground">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
