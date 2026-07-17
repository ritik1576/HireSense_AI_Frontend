import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import ActionButton from '../../components/common/ActionButton';
import { Save } from 'lucide-react';

export default function Settings() {
  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Account Settings" 
          subtitle="Configure notification logs, profile visibilities, and account settings." 
          action={
            <ActionButton variant="primary" icon={Save}>
              Save Settings
            </ActionButton>
          }
        />

        <div className="space-y-6">
          <SectionCard title="Job Search Preferences" subtitle="Control who can find your profile.">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-foreground">Open to opportunities</p>
                  <p className="text-xs text-foreground/50 mt-0.5">Allow recruiters matching your qualification score to find your profile.</p>
                </div>
                <input type="checkbox" defaultChecked className="h-4 w-4 bg-background text-primary rounded" />
              </div>
            </div>
          </SectionCard>
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
