import React from 'react';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import ActionButton from '../../components/common/ActionButton';
import { Building2, Save } from 'lucide-react';

export default function CompanyProfile() {
  return (
    <RecruiterLayout>
      <PageContainer>
        <PageHeader 
          title="Company Profile" 
          subtitle="Keep your company info and workspace branding up to date." 
          action={
            <ActionButton variant="primary" icon={Save}>
              Save Profile
            </ActionButton>
          }
        />

        <div className="grid md:grid-cols-[250px_1fr] gap-8">
          <div className="card-soft rounded-3xl p-8 bg-surface/50 border border-border/50 text-center flex flex-col items-center h-fit space-y-4">
            <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center text-primary border border-primary/20">
              <Building2 size={48} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">TechCorp</h3>
              <p className="text-xs text-foreground/50 mt-1">SaaS & Software</p>
            </div>
            <ActionButton variant="outline" size="sm">
              Upload Logo
            </ActionButton>
          </div>

          <SectionCard title="Corporate Details" subtitle="Enter your corporate entity details here.">
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-foreground/80">Company Legal Name</label>
                  <input type="text" defaultValue="TechCorp Solutions Inc." className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-foreground/80">Website Link</label>
                  <input type="text" defaultValue="https://techcorp.example.com" className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-foreground/80">Company Description</label>
                <textarea rows={4} className="w-full bg-surface-strong/30 border border-border/50 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none resize-none" defaultValue="TechCorp solutions is the leading provider of SaaS optimization platforms." />
              </div>
            </div>
          </SectionCard>
        </div>
      </PageContainer>
    </RecruiterLayout>
  );
}
