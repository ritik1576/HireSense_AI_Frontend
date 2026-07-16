import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import ActionButton from '../../components/common/ActionButton';

export default function SavedJobs() {
  const savedData = [
    { id: 1, title: 'Frontend Developer', company: 'DevSolutions', match: '96%', location: 'Remote' },
    { id: 2, title: 'React Engineer', company: 'CloudCore', match: '90%', location: 'Hybrid' }
  ];

  const columns = [
    { key: 'title', label: 'Job Title', sortable: true },
    { key: 'company', label: 'Company', sortable: true },
    { key: 'location', label: 'Location', sortable: true },
    { key: 'match', label: 'Match Strength', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <ActionButton variant="primary" size="sm">Apply Now</ActionButton>
          <button className="text-destructive hover:underline text-xs font-semibold">Remove</button>
        </div>
      )
    }
  ];

  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Saved Jobs" 
          subtitle="Keep track of jobs you are interested in and apply later." 
        />
        
        <DataTable 
          columns={columns} 
          data={savedData} 
          searchPlaceholder="Search saved jobs..." 
          searchKeys={['title', 'company']}
        />
      </PageContainer>
    </CandidateLayout>
  );
}
