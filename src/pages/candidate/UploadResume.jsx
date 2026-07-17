import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import ActionButton from '../../components/common/ActionButton';
import { Upload, CloudUpload } from 'lucide-react';

export default function UploadResume() {
  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Upload Resume" 
          subtitle="Upload your latest CV or resume to let AI match you to companies." 
        />

        <div className="card-soft rounded-3xl p-16 bg-surface/30 border-2 border-dashed border-border hover:border-primary/50 flex flex-col items-center justify-center text-center transition-all duration-300">
          <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 text-primary border border-primary/20">
            <CloudUpload size={32} />
          </div>
          <h3 className="text-xl font-semibold text-foreground/90 mb-2">Drag and drop your resume</h3>
          <p className="text-foreground/60 max-w-sm mb-8 leading-relaxed">
            Support for PDF, DOC, and DOCX files. The AI parser will automatically scan and structure your qualifications.
          </p>
          <ActionButton variant="primary" icon={Upload}>
            Browse Files
          </ActionButton>
        </div>
      </PageContainer>
    </CandidateLayout>
  );
}
