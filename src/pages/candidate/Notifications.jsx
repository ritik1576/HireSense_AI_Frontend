import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import { Bell } from 'lucide-react';

export default function Notifications() {
  const alerts = [
    { id: 1, title: 'Interview Scheduled', desc: 'DesignCo has invited you for a technical screening on Oct 18.', time: '2 hours ago' },
    { id: 2, title: 'Application Update', desc: 'You have been shortlisted for Frontend Engineer at BuildApp.', time: '1 day ago' }
  ];

  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Notifications" 
          subtitle="Stay updated on recent matching activities and interview invites." 
        />

        <div className="space-y-4">
          {alerts.map((item) => (
            <div key={item.id} className="card-soft rounded-2xl p-5 bg-surface/50 border border-border/50 flex items-start gap-4 hover:border-primary/30 transition-colors duration-300">
              <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                <Bell size={18} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start gap-4">
                  <p className="font-semibold text-foreground text-sm">{item.title}</p>
                  <span className="text-[10px] text-foreground/50 font-medium shrink-0">{item.time}</span>
                </div>
                <p className="text-xs text-foreground/60 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
