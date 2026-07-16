import React from 'react';
import { useParams, Link } from 'react-router-dom';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { 
  UserCircle, Mail, Phone, MapPin, Briefcase, Download, 
  CheckCircle2, XCircle, Calendar, Sparkles, BrainCircuit,
  GraduationCap, FileText, ChevronLeft, Target, AlertTriangle, Check
} from 'lucide-react';

export default function CandidateDetails() {
  const { id } = useParams();

  // Static state for UI demonstration (no backend logic)
  const candidate = {
    name: 'Alice Johnson',
    role: 'Senior Frontend Developer',
    status: 'Shortlisted',
    matchScore: 95,
    email: 'alice.johnson@example.com',
    phone: '+1 (555) 123-4567',
    experience: '6 Years',
    location: 'San Francisco, CA (Remote)',
    resumeName: 'Alice_Johnson_Resume_2026.pdf',
    education: 'B.S. Computer Science, Stanford University (2020)',
    expSummary: 'Led frontend teams at TechCorp. Specialized in React performance optimization and scalable architecture.',
    skills: {
      technical: ['React', 'TypeScript', 'Next.js', 'TailwindCSS', 'Redux', 'GraphQL'],
      soft: ['Leadership', 'Communication', 'Problem Solving', 'Mentoring'],
      languages: ['English (Native)', 'Spanish (Conversational)'],
      certifications: ['AWS Certified Developer', 'Meta Advanced React']
    },
    aiAnalysis: {
      strengths: ['Exceptional React expertise', 'Strong leadership background', 'Perfect cultural fit score'],
      missing: ['Python (Backend)', 'Docker'],
      weaknesses: ['Limited mobile development experience'],
      recommendation: 'Highly Recommended for Interview'
    }
  };

  const timelineStages = [
    { label: 'Applied', date: 'Oct 12, 2026', completed: true },
    { label: 'Screening', date: 'Oct 14, 2026', completed: true },
    { label: 'Interview', date: 'Pending', completed: false, current: true },
    { label: 'Offer', date: '', completed: false },
    { label: 'Hired', date: '', completed: false }
  ];

  const getStatusBadge = (status) => {
    switch(status.toLowerCase()) {
      case 'shortlisted': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'interview': return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'hired': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'rejected': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <RecruiterLayout>
      <div className="p-4 md:p-8 space-y-6 max-w-[1600px] mx-auto pb-20 fade-up">
        
        {/* Back Navigation */}
        <Link to="/recruiter/candidates" className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-primary transition-colors">
          <ChevronLeft size={16} /> Back to Candidates
        </Link>

        {/* 1. Candidate Header */}
        <div className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="h-24 w-24 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <UserCircle size={48} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="font-display text-2xl md:text-3xl text-foreground font-bold">{candidate.name}</h1>
                <span className={`px-3 py-1 text-xs font-semibold rounded-md border ${getStatusBadge(candidate.status)}`}>
                  {candidate.status}
                </span>
                <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
                  <Sparkles size={14} className="text-primary" />
                  <span className="font-bold text-primary text-sm">{candidate.matchScore}% Match</span>
                </div>
              </div>
              <p className="text-lg text-foreground/70 font-medium">{candidate.role}</p>
            </div>
          </div>
          
          {/* Header Quick Actions */}
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
             <button className="flex-1 md:flex-none btn-primary py-2.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm">
                <Calendar size={16} /> Schedule
             </button>
             <button className="flex-1 md:flex-none btn-outline py-2.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 bg-surface-strong/30 hover:border-primary transition-colors">
                <CheckCircle2 size={16} /> Shortlist
             </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_350px] gap-6 items-start">
          
          {/* Left Column (Main Content) */}
          <div className="space-y-6">
            
            {/* 2. Personal Information Card */}
            <section className="card-soft rounded-3xl p-6 md:p-8 bg-surface/30 border border-border/50">
              <h3 className="text-lg font-semibold text-foreground/90 mb-6 flex items-center gap-2">
                <UserCircle size={20} className="text-primary" /> Personal Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-surface-strong rounded-xl text-foreground/60"><Mail size={18} /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60">Email Address</p>
                    <p className="text-foreground font-medium">{candidate.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-surface-strong rounded-xl text-foreground/60"><Phone size={18} /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60">Phone Number</p>
                    <p className="text-foreground font-medium">{candidate.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-surface-strong rounded-xl text-foreground/60"><Briefcase size={18} /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60">Experience</p>
                    <p className="text-foreground font-medium">{candidate.experience}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-surface-strong rounded-xl text-foreground/60"><MapPin size={18} /></div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60">Location</p>
                    <p className="text-foreground font-medium">{candidate.location}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Resume Summary Card */}
            <section className="card-soft rounded-3xl p-6 md:p-8 bg-surface/30 border border-border/50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-lg font-semibold text-foreground/90 flex items-center gap-2">
                  <FileText size={20} className="text-primary" /> Resume Summary
                </h3>
                <button className="btn-outline py-2 px-4 rounded-xl text-sm flex items-center gap-2 bg-primary/5 border-primary/20 hover:border-primary/50 text-primary">
                  <Download size={16} /> Download Resume
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-foreground/60 mb-2 flex items-center gap-2">
                    <GraduationCap size={16} /> Education
                  </p>
                  <p className="text-foreground font-medium bg-surface-strong/30 p-4 rounded-xl border border-border/50">
                    {candidate.education}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground/60 mb-2 flex items-center gap-2">
                    <Briefcase size={16} /> Experience Summary
                  </p>
                  <p className="text-foreground/80 leading-relaxed bg-surface-strong/30 p-4 rounded-xl border border-border/50">
                    {candidate.expSummary}
                  </p>
                </div>
              </div>
            </section>

            {/* 4. Skills Section */}
            <section className="card-soft rounded-3xl p-6 md:p-8 bg-surface/30 border border-border/50">
              <h3 className="text-lg font-semibold text-foreground/90 mb-6 flex items-center gap-2">
                <Target size={20} className="text-primary" /> Skills & Qualifications
              </h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-foreground/60 mb-3">Technical Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.technical.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-lg text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground/60 mb-3">Soft Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.soft.map(skill => (
                      <span key={skill} className="px-3 py-1.5 bg-surface-strong border border-border/50 text-foreground/80 rounded-lg text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-medium text-foreground/60 mb-3">Languages</p>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.languages.map(lang => (
                        <span key={lang} className="px-3 py-1.5 bg-surface-strong border border-border/50 text-foreground/80 rounded-lg text-sm font-medium">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60 mb-3">Certifications</p>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.certifications.map(cert => (
                        <span key={cert} className="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-sm font-medium">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. AI Match Analysis */}
            <section className="card-soft rounded-3xl p-6 md:p-8 bg-gradient-to-br from-surface to-background border border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <BrainCircuit size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary">HireSense AI Analysis</h3>
                  <p className="text-sm text-foreground/60">Deep learning evaluation against job requirements</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-surface/50 p-5 rounded-2xl border border-border/50">
                  <p className="text-sm font-medium text-foreground/60 mb-3 flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-500"/> Key Strengths</p>
                  <ul className="space-y-2">
                    {candidate.aiAnalysis.strengths.map((item, i) => (
                      <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-surface/50 p-5 rounded-2xl border border-border/50">
                   <div className="mb-4">
                    <p className="text-sm font-medium text-foreground/60 mb-2 flex items-center gap-2"><AlertTriangle size={16} className="text-amber-500"/> Missing Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {candidate.aiAnalysis.missing.map((item, i) => (
                        <span key={i} className="px-2 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded text-xs font-medium">{item}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground/60 mb-2 flex items-center gap-2"><XCircle size={16} className="text-destructive"/> Weaknesses</p>
                    <ul className="space-y-1">
                      {candidate.aiAnalysis.weaknesses.map((item, i) => (
                        <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
                          <span className="text-destructive mt-0.5">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 flex items-center justify-between">
                 <p className="text-sm font-medium text-foreground/80">
                   <span className="text-foreground/60">AI Recommendation:</span> <span className="font-bold text-primary">{candidate.aiAnalysis.recommendation}</span>
                 </p>
                 <Sparkles size={20} className="text-primary opacity-50" />
              </div>
            </section>

          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-6">
            
            {/* 7. Recruiter Actions */}
            <section className="card-soft rounded-3xl p-6 bg-surface/30 border border-border/50 space-y-3">
              <h3 className="font-semibold text-foreground/90 mb-4">Quick Actions</h3>
              <button className="w-full btn-primary py-2.5 rounded-xl text-sm flex items-center justify-center gap-2">
                <CheckCircle2 size={16} /> Shortlist Candidate
              </button>
              <button className="w-full btn-outline py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 bg-surface hover:border-primary transition-colors">
                <Calendar size={16} /> Schedule Interview
              </button>
              <button className="w-full btn-outline py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 bg-surface hover:border-primary text-primary transition-colors border-primary/20">
                <Download size={16} /> Download Resume
              </button>
              <div className="pt-2 border-t border-border/50 mt-2">
                 <button className="w-full py-2.5 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors flex items-center justify-center gap-2 border border-transparent">
                   <XCircle size={16} /> Reject Candidate
                 </button>
              </div>
            </section>

            {/* 6. Hiring Timeline */}
            <section className="card-soft rounded-3xl p-6 bg-surface/30 border border-border/50">
              <h3 className="font-semibold text-foreground/90 mb-6">Hiring Timeline</h3>
              <div className="relative pl-3 space-y-6">
                {/* Vertical Line */}
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-border/60"></div>
                
                {timelineStages.map((stage, i) => (
                  <div key={i} className="relative flex gap-4 items-start">
                    <div className={`h-4 w-4 rounded-full mt-0.5 relative z-10 flex items-center justify-center ${
                      stage.completed 
                        ? 'bg-emerald-500 border-2 border-emerald-500' 
                        : stage.current 
                          ? 'bg-primary border-2 border-primary ring-4 ring-primary/20' 
                          : 'bg-surface border-2 border-border/80'
                    }`}>
                      {stage.completed && <Check size={10} className="text-white" />}
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${stage.current ? 'text-primary' : stage.completed ? 'text-foreground' : 'text-foreground/50'}`}>
                        {stage.label}
                      </p>
                      {stage.date && (
                        <p className="text-xs text-foreground/50 mt-0.5">{stage.date}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>

      </div>
    </RecruiterLayout>
  );
}
