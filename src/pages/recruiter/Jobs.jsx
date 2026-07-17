import React from 'react';
import RecruiterLayout from '../../layouts/RecruiterLayout';
import PageContainer from '../../components/common/PageContainer';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import ActionButton from '../../components/common/ActionButton';
import StatusBadge from '../../components/common/StatusBadge';
import { Plus, Briefcase } from 'lucide-react';

export default function Jobs() {
  const jobsData = [
    { id: 1, title: 'Senior Frontend Developer', department: 'Engineering', location: 'San Francisco, CA (Remote)', status: 'SUCCESS', applicants: 45 },
    { id: 2, title: 'Fullstack Engineer (React/Python)', department: 'Engineering', location: 'Austin, TX (Hybrid)', status: 'SUCCESS', applicants: 32 },
    { id: 3, title: 'Lead Product Designer', department: 'Design', location: 'New York, NY', status: 'WARNING', applicants: 18 },
    { id: 4, title: 'Backend Software Engineer', department: 'Engineering', location: 'Remote', status: 'ERROR', applicants: 60 }
  ];

  const columns = [
    { key: 'title', label: 'Job Title', sortable: true },
    { key: 'department', label: 'Department', sortable: true },
    { key: 'location', label: 'Location', sortable: true },
    { key: 'applicants', label: 'Applicants', sortable: true },
    { 
      key: 'status', 
      label: 'Status', 
      sortable: true,
      render: (row) => <StatusBadge status={row.status === 'SUCCESS' ? 'ACTIVE' : row.status === 'WARNING' ? 'DRAFT' : 'CLOSED'} />
    },
    {
      key: 'actions',
      label: 'Actions',
      render: () => (
        <div className="flex gap-2">
          <button className="text-primary hover:underline text-xs font-semibold">Edit</button>
          <button className="text-foreground/50 hover:text-foreground text-xs font-semibold">View Applicants</button>
        </div>
      )
    }
  ];

  return (
    <RecruiterLayout>
      <PageContainer>
        <PageHeader 
          title="Job Postings" 
          subtitle="Manage your active job opportunities and monitor applications." 
          action={
            <ActionButton variant="primary" icon={Plus}>
              Create Job
            </ActionButton>
          }
        />
        
        <DataTable 
          columns={columns} 
          data={jobsData} 
          searchPlaceholder="Search jobs..." 
          searchKeys={['title', 'department', 'location']}
        />
      </PageContainer>
    </RecruiterLayout>
  );
}
