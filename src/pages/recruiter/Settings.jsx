import React from 'react';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import ActionButton from '../../components/common/ActionButton';
import { Settings as SettingsIcon, Save } from 'lucide-react';

export default function Settings() {
  return (
    <RecruiterLayout>
      <PageContainer>
        <PageHeader 
          title="Workspace Settings" 
          subtitle="Manage notification frequencies, integrations, and preferences." 
          action={
            <ActionButton variant="primary" icon={Save}>
              Save Settings
            </ActionButton>
          }
        />

        <div className="space-y-6">
          <SectionCard title="Email Notifications" subtitle="Decide when and how often you get emails.">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Weekly Candidate Digest</p>
                  <p className="text-xs text-foreground/50 mt-0.5">Receive summary logs of matched resumes once per week.</p>
                </div>
                <input type="checkbox" defaultChecked className="h-4 w-4 bg-background text-primary rounded" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Interview Confirmations</p>
                  <p className="text-xs text-foreground/50 mt-0.5">Receive email notices instantly when candidates confirm calendar times.</p>
                </div>
                <input type="checkbox" defaultChecked className="h-4 w-4 bg-background text-primary rounded" />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Integrations" subtitle="Connect external calendar providers for interviews.">
             <div className="flex items-center justify-between bg-surface-strong/20 p-4 rounded-2xl border border-border/50">
               <div>
                 <p className="text-sm font-semibold text-foreground">Google Calendar</p>
                 <p className="text-xs text-foreground/50 mt-0.5">Schedule candidate interviews via Google Meet automatically.</p>
               </div>
               <ActionButton variant="outline" size="sm">Connect Calendar</ActionButton>
             </div>
          </SectionCard>
        </div>
      </PageContainer>
    </RecruiterLayout>
  );
}
