import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import ActionButton from '../../components/common/ActionButton';
import { Calendar } from 'lucide-react';

export default function InterviewSchedule() {
  const interviews = [
    { company: 'DesignCo', role: 'UI Developer', date: 'Oct 18, 2026', time: '10:00 AM (Remote)' },
    { company: 'BuildApp', role: 'Frontend Engineer', date: 'Oct 22, 2026', time: '2:30 PM (Remote)' }
  ];

  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Interview Schedule" 
          subtitle="Manage and join your upcoming technical screenings and recruiter interviews." 
        />

        <div className="grid md:grid-cols-2 gap-6">
          {interviews.map((item, idx) => (
            <SectionCard key={idx} title={item.company} subtitle={item.role}>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-foreground/75 text-sm">
                  <Calendar size={16} className="text-primary" />
                  <span>{item.date} at {item.time}</span>
                </div>
                <div className="pt-2">
                  <ActionButton variant="primary">Join Interview Meeting</ActionButton>
                </div>
              </div>
            </SectionCard>
          ))}
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
