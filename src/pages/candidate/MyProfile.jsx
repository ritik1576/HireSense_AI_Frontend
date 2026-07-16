import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import ActionButton from '../../components/common/ActionButton';
import { UserCircle, Save } from 'lucide-react';

export default function MyProfile() {
  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="My Profile" 
          subtitle="Maintain your contact information, education, and career experience." 
          action={
            <ActionButton variant="primary" icon={Save}>
              Save Profile
            </ActionButton>
          }
        />

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50 text-center flex flex-col items-center h-fit space-y-4">
            <div className="h-32 w-32 bg-accent/10 rounded-full flex items-center justify-center text-accent border border-accent/20">
              <UserCircle size={48} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Alice Johnson</h3>
              <p className="text-xs text-foreground/50 mt-1">Senior Frontend Developer</p>
            </div>
            <ActionButton variant="outline" size="sm">
              Upload Photo
            </ActionButton>
          </div>

          <SectionCard title="Contact Details" subtitle="Enter your personal details below.">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-foreground/80">Full Name</label>
                  <input type="text" defaultValue="Alice Johnson" className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-foreground/80">Primary Email</label>
                  <input type="email" defaultValue="alice.johnson@example.com" className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-foreground/80">Phone Number</label>
                  <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-foreground/80">Highest Qualification</label>
                  <input type="text" defaultValue="B.S. in Computer Science" className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none" />
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
