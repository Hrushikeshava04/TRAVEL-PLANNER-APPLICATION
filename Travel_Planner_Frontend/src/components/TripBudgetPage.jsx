import React from 'react';
import { useParams } from 'react-router-dom';
import BudgetManagement from './BudgetManagement';

function TripBudgetPage() {
  const { tripId } = useParams();
  const token = localStorage.getItem('token'); // Get JWT token

  return <BudgetManagement tripId={tripId} token={token} />;
}

export default TripBudgetPage;
