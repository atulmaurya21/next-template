"use client"
import CommonTable from '@qcVkyc/components/layout/Table';
import React from 'react';
import { useRouter } from 'next/navigation';

const Page = () => {
const router = useRouter();

   const feedbackQuestions = [
  {
    name: 'How satisfied are you with our service?',
    companyId: '123e4563',
    validFrom: '24-01-01',
    validTo: '25-12-31',
    status: 'Active',
    isMandatory: 'Yes',
  },
  {
    name: 'Would you recommend us?',
    companyId: '123e4564',
    validFrom: '24-01-01',
    validTo: '25-12-31',
    status: 'Active',
    isMandatory: 'No',
  },
  {
    name: 'Please provide additional comments.',
    companyId: '123e4565',
    validFrom: '24-01-01',
    validTo: '25-12-31',
    status: 'Inactive',
    isMandatory: 'No',
  },
  {
    name: 'Rate the application ease of use.',
    companyId: '123e4566',
    validFrom: '24-01-01',
    validTo: '25-12-31',
    status: 'Active',
    isMandatory: 'Yes',
  },
  {
    name: 'Was your problem resolved?',
    companyId: '123e4567',
    validFrom: '24-01-01',
    validTo: '25-12-31',
    status: 'Active',
    isMandatory: 'Yes',
  }
];

const columns = [
  { label: 'Name', accessor: 'name' },
  { label: 'Company ID', accessor: 'companyId' },
  { label: 'Valid From', accessor: 'validFrom' },
  { label: 'Valid To', accessor: 'validTo' },
  { label: 'Status', accessor: 'status' },
  { label: 'Mandatory', accessor: 'isMandatory' },
];

const navigateToTenant = () =>{
    router.push('/feedback-questions/create');
}
  return (
    <div className='bg-white h-screen'>
          <CommonTable title="Feedback Question" columns={columns} data={feedbackQuestions} onClick={navigateToTenant} buttonName='+ Create New Feedback'/>
    </div>
  );
}

export default Page;
