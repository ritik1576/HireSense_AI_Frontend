import React from 'react';
import RecruiterLayout from '../../components/layout/RecruiterLayout';
import { UserCircle, Mail, Briefcase, Key } from 'lucide-react';

export default function Profile() {
  return (
    <RecruiterLayout>
      <div className="p-8 space-y-10 max-w-[1600px] mx-auto pb-20 fade-up">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-2xl text-primary font-semibold">Your Profile</h1>
            <p className="text-sm text-foreground/60 mt-0.5">Manage your account settings and preferences.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          <section className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50 text-center flex flex-col items-center h-fit">
             <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary border border-primary/20">
                <UserCircle size={64} />
             </div>
             <h2 className="text-xl font-semibold text-foreground">Recruiter</h2>
             <p className="text-sm text-foreground/60 mb-6">recruiter@hiresense.ai</p>
             <button className="btn-outline w-full py-2 rounded-xl text-sm border-border hover:border-primary">
                Edit Avatar
             </button>
          </section>

          <section className="space-y-6">
             <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                   <UserCircle size={20} className="text-primary" /> Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                   <div>
                      <label className="text-sm font-medium text-foreground/70 mb-1 block">Full Name</label>
                      <div className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground/50">
                         Recruiter Name
                      </div>
                   </div>
                   <div>
                      <label className="text-sm font-medium text-foreground/70 mb-1 block">Email Address</label>
                      <div className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground/50 flex items-center gap-2">
                         <Mail size={16} /> recruiter@hiresense.ai
                      </div>
                   </div>
                </div>
             </div>

             <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                   <Briefcase size={20} className="text-primary" /> Professional Details
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                   <div>
                      <label className="text-sm font-medium text-foreground/70 mb-1 block">Role</label>
                      <div className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground/50">
                         Senior Recruiter
                      </div>
                   </div>
                   <div>
                      <label className="text-sm font-medium text-foreground/70 mb-1 block">Department</label>
                      <div className="w-full bg-surface-strong/30 border border-border/50 rounded-xl p-3 text-foreground/50">
                         Human Resources
                      </div>
                   </div>
                </div>
             </div>
             
             <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                   <Key size={20} className="text-primary" /> Security
                </h3>
                <p className="text-sm text-foreground/60 mb-4">Password change functionality is not yet available.</p>
                <button className="btn-primary py-2 px-6 rounded-xl text-sm" disabled>
                   Change Password
                </button>
             </div>
          </section>
        </div>
      </div>
    </RecruiterLayout>
  );
}
