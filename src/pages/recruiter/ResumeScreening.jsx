import React, { useState } from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { 
  FileText, Upload, Sparkles, CloudUpload, File, CheckCircle2, 
  Trash2, Eye, BrainCircuit, Activity, BarChart, Target,
  User, Mail, Phone, Briefcase, GraduationCap, Award, Check
} from 'lucide-react';

export default function ResumeScreening() {
  const [isDragging, setIsDragging] = useState(false);
  
  // Dummy data to show UI design
  const resumesList = [
    { id: 1, name: 'Alice Johnson', file: 'alice_johnson_resume.pdf', date: 'Oct 15, 2026', status: 'Completed' },
    { id: 2, name: 'Michael Smith', file: 'm_smith_cv2026.docx', date: 'Oct 15, 2026', status: 'Parsing' },
    { id: 3, name: 'Sarah Williams', file: 'sarah_williams.pdf', date: 'Oct 14, 2026', status: 'Failed' },
  ];

  const parsedData = {
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    phone: '+1 (555) 123-4567',
    experience: '6 Years in Frontend Development',
    education: 'B.S. Computer Science, Stanford University',
    skills: ['React', 'TypeScript', 'Next.js', 'TailwindCSS'],
    certificates: ['AWS Certified Developer'],
    projects: ['E-commerce Platform Redesign', 'Internal Dashboard UI']
  };

  const getStatusBadge = (status) => {
    switch(status.toLowerCase()) {
      case 'completed': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
      case 'parsing': return 'bg-amber-50 text-amber-600 border-amber-200';
      case 'failed': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <RecruiterLayout>
      <div className="p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto pb-20 fade-up">
        
        {/* 1. Page Header */}
        <div>
          <h1 className="font-display text-2xl md:text-3xl text-primary font-semibold">Resume Screening</h1>
          <p className="text-sm text-foreground/60 mt-1">Upload resumes and let AI automatically parse and evaluate candidates.</p>
        </div>

        <div className="grid xl:grid-cols-[1fr_350px] gap-8">
          
          <div className="space-y-8">
            {/* 2. Upload Area */}
            <section className={`card-soft rounded-3xl p-10 border-2 border-dashed transition-all flex flex-col items-center justify-center text-center ${
              isDragging ? 'border-primary bg-primary/5' : 'border-border/60 bg-surface/30 hover:border-primary/50'
            }`}>
              <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary shadow-inner">
                <CloudUpload size={36} />
              </div>
              <h3 className="text-xl font-semibold text-foreground/90 mb-2">Upload Resumes</h3>
              <p className="text-foreground/60 max-w-md mb-6">
                Drag and drop your candidate resumes here, or click to browse files. 
                <br/><span className="text-xs mt-2 block">Supported formats: PDF, DOC, DOCX (Max 10MB)</span>
              </p>
              <button className="btn-primary py-3 px-8 rounded-xl text-sm font-medium flex items-center gap-2 shadow-md">
                Select Files
              </button>
            </section>

            {/* 4. Resume Parsing Preview */}
            <section className="card-soft rounded-3xl p-6 md:p-8 bg-surface/50 border border-border/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-primary/10 rounded-xl text-primary"><FileText size={20} /></div>
                <h3 className="text-lg font-semibold text-foreground">Parsing Preview: <span className="font-medium text-foreground/70">alice_johnson_resume.pdf</span></h3>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-surface-strong/30 p-4 rounded-2xl border border-border/50">
                  <p className="text-xs font-medium text-foreground/50 mb-1 flex items-center gap-1.5"><User size={14}/> Full Name</p>
                  <p className="font-semibold text-sm">{parsedData.name}</p>
                </div>
                <div className="bg-surface-strong/30 p-4 rounded-2xl border border-border/50">
                  <p className="text-xs font-medium text-foreground/50 mb-1 flex items-center gap-1.5"><Mail size={14}/> Email</p>
                  <p className="font-semibold text-sm truncate" title={parsedData.email}>{parsedData.email}</p>
                </div>
                <div className="bg-surface-strong/30 p-4 rounded-2xl border border-border/50">
                  <p className="text-xs font-medium text-foreground/50 mb-1 flex items-center gap-1.5"><Phone size={14}/> Phone</p>
                  <p className="font-semibold text-sm">{parsedData.phone}</p>
                </div>
                <div className="bg-surface-strong/30 p-4 rounded-2xl border border-border/50">
                  <p className="text-xs font-medium text-foreground/50 mb-1 flex items-center gap-1.5"><Briefcase size={14}/> Experience</p>
                  <p className="font-semibold text-sm truncate" title={parsedData.experience}>{parsedData.experience}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-surface-strong/30 p-5 rounded-2xl border border-border/50">
                  <p className="text-sm font-medium text-foreground/60 mb-3 flex items-center gap-2"><GraduationCap size={16}/> Education</p>
                  <p className="text-sm font-medium">{parsedData.education}</p>
                </div>
                <div className="bg-surface-strong/30 p-5 rounded-2xl border border-border/50">
                  <p className="text-sm font-medium text-foreground/60 mb-3 flex items-center gap-2"><Award size={16}/> Skills & Certs</p>
                  <div className="flex flex-wrap gap-2">
                    {parsedData.skills.map(s => <span key={s} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20">{s}</span>)}
                  </div>
                </div>
              </div>
            </section>
            
            {/* 3. Uploaded Resume List */}
            <section className="card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50">
              <div className="px-6 py-5 border-b border-border/50 flex justify-between items-center bg-surface/80">
                <h3 className="font-semibold text-lg text-foreground">Recent Uploads</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-surface-strong/40 text-foreground/60 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-medium">Candidate Name</th>
                      <th className="px-6 py-4 font-medium">Resume Name</th>
                      <th className="px-6 py-4 font-medium">Upload Date</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {resumesList.map((item) => (
                      <tr key={item.id} className="hover:bg-surface-strong/20 transition-colors">
                        <td className="px-6 py-4 font-semibold text-foreground">{item.name}</td>
                        <td className="px-6 py-4 text-foreground/80 flex items-center gap-2">
                          <File size={14} className="text-primary/70" /> {item.file}
                        </td>
                        <td className="px-6 py-4 text-foreground/70 font-medium">{item.date}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${getStatusBadge(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button className="text-foreground/60 hover:text-primary transition-colors" title="View"><Eye size={16} /></button>
                            <button className="text-foreground/60 hover:text-destructive transition-colors" title="Delete"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            {/* 5. AI Screening Result */}
            <section className="card-soft rounded-3xl p-6 bg-gradient-to-br from-surface to-background border border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 bg-primary/10 rounded-xl text-primary flex items-center justify-center">
                  <BrainCircuit size={20} />
                </div>
                <h3 className="font-semibold text-lg text-primary">AI Evaluation</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-surface/50 p-4 rounded-2xl border border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><Activity size={16}/></div>
                    <p className="text-sm font-medium">Resume Score</p>
                  </div>
                  <span className="font-bold text-lg text-emerald-600">92/100</span>
                </div>

                <div className="bg-surface/50 p-4 rounded-2xl border border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><BarChart size={16}/></div>
                    <p className="text-sm font-medium">Profile Completeness</p>
                  </div>
                  <span className="font-bold text-lg text-blue-600">100%</span>
                </div>

                <div className="bg-surface/50 p-4 rounded-2xl border border-border/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><Target size={16}/></div>
                    <p className="text-sm font-medium">Keyword Match</p>
                  </div>
                  <span className="font-bold text-lg text-purple-600">85%</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Recommendation</p>
                <p className="text-sm font-medium text-foreground/80">Strong match for Frontend Developer role. Recommended for immediate technical screening.</p>
              </div>
            </section>

            {/* 6. Processing Timeline */}
            <section className="card-soft rounded-3xl p-6 bg-surface/30 border border-border/50">
              <h3 className="font-semibold text-foreground/90 mb-6 flex items-center gap-2">
                <Activity size={18} className="text-primary"/> Processing Status
              </h3>
              <div className="relative pl-3 space-y-5">
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-border/60"></div>
                
                {[
                  { label: 'Uploaded', time: '10:42 AM', done: true },
                  { label: 'Parsing Data', time: '10:42 AM', done: true },
                  { label: 'AI Analysis', time: '10:43 AM', done: true },
                  { label: 'Completed', time: 'Just now', done: true, current: true }
                ].map((step, i) => (
                  <div key={i} className="relative flex gap-4 items-start">
                    <div className={`h-4 w-4 rounded-full mt-0.5 relative z-10 flex items-center justify-center ${
                      step.done && !step.current ? 'bg-emerald-500 border-2 border-emerald-500' : 
                      step.current ? 'bg-primary border-2 border-primary ring-4 ring-primary/20' : 
                      'bg-surface border-2 border-border/80'
                    }`}>
                      {step.done && !step.current && <Check size={10} className="text-white" />}
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${step.current ? 'text-primary' : step.done ? 'text-foreground' : 'text-foreground/50'}`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-foreground/50 mt-0.5">{step.time}</p>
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
