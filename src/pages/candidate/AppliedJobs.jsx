import React from 'react';
import CandidateLayout from '../../layouts/CandidateLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import StatusBadge from '../../components/common/StatusBadge';

export default function AppliedJobs() {
  const appliedData = [
    { id: 1, title: 'Senior Frontend Developer', company: 'TechCorp', date: 'Oct 12, 2026', status: 'SUCCESS' },
    { id: 2, title: 'React Engineer', company: 'BuildApp', date: 'Oct 15, 2026', status: 'INFO' }
  ];

  const columns = [
    { key: 'title', label: 'Job Title', sortable: true },
    { key: 'company', label: 'Company', sortable: true },
    { key: 'date', label: 'Applied Date', sortable: true },
    { 
      key: 'status', 
      label: 'Status', 
      sortable: true,
      render: (row) => <StatusBadge status={row.status === 'SUCCESS' ? 'SHORTLISTED' : 'APPLIED'} />
    }
  ];

  return (
    <CandidateLayout>
      <PageContainer>
        <PageHeader 
          title="Applied Jobs" 
          subtitle="Track the application status of roles you have applied for." 
        />
        
        <DataTable 
          columns={columns} 
          data={appliedData} 
          searchPlaceholder="Search applied jobs..." 
          searchKeys={['title', 'company']}
        />
      </PageContainer>
    </CandidateLayout>
  );
}
