import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import SectionCard from '../../components/common/SectionCard';
import StatsCard from '../../components/common/StatsCard';
import { Sparkles, BrainCircuit, Activity, AlertTriangle } from 'lucide-react';

export default function ResumeAnalysis() {
  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Resume Analysis" 
          subtitle="Detailed breakdown of your resume structure, keyword match, and profile health." 
        />

        <div className="grid sm:grid-cols-3 gap-6">
          <StatsCard icon={BrainCircuit} value="88/100" label="AI Evaluation Score" trend="Strong" variant="primary" />
          <StatsCard icon={Activity} value="100%" label="Profile Completeness" trend="Done" variant="success" />
          <StatsCard icon={Sparkles} value="92%" label="Top Role Match" trend="High" variant="info" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <SectionCard title="AI Feedback & Strengths">
            <ul className="space-y-3">
              <li className="text-sm text-foreground/80 flex items-start gap-2">
                <span className="text-emerald-500">•</span> Strong demonstration of core React and TypeScript capabilities.
              </li>
              <li className="text-sm text-foreground/80 flex items-start gap-2">
                <span className="text-emerald-500">•</span> Clear architectural details and layout metrics.
              </li>
            </ul>
          </SectionCard>

          <SectionCard title="Improvement Suggestions">
            <div className="space-y-4">
              <div className="flex gap-2.5 items-start text-sm bg-amber-500/5 p-4 rounded-xl border border-amber-500/10">
                <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-500">Missing Backend Keywords</p>
                  <p className="text-xs text-foreground/60 mt-1">Our match algorithm suggests adding Python, Docker, or Node.js to expand matching options.</p>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
