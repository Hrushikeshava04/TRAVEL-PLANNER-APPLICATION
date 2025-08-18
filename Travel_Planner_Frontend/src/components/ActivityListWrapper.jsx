import React from 'react';
import { useParams } from 'react-router-dom';
import ActivityList from './ActivityList';

function ActivityListWrapper() {
  const { tripId } = useParams();

  return <ActivityList tripId={tripId} />;
}

export default ActivityListWrapper;
