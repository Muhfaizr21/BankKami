import React from 'react';
import DepositForm from '../components/DepositForm';

const Dashboard = () => {
  return (
    <main className="bk-container" style={{ paddingTop: 40, paddingBottom: 60 }}>
      <h1 className="bk-heading" style={{ marginBottom: 24 }}>
        Dashboard Setoran Bankami
      </h1>
      <DepositForm />
    </main>
  );
};

export default Dashboard;
