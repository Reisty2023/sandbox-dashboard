import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTakeOut, getTakeoutOverview } from '../../../service/api';
import { useState } from 'react';

const useTakeout = () => {
  const [searchParams] = useSearchParams();

  const startParams =
    searchParams.get('start') || new Date().toISOString().split('T')[0];
  const endParams = searchParams.get('end') || '';

  const [reservationDate, setReservationDate] = useState({
    start: startParams,
    end: endParams,
  });

  // Update query string in URL
  const updateUrlParams = (start, end) => {
    const url = new URL(window.location.href);
    url.searchParams.set('start', start);
    url.searchParams.set('end', end);
    window.history.pushState({}, '', url);
  };

  const handleUpdateDate = (start, end) => {
    setReservationDate({ start, end });
    updateUrlParams(start, end);
  };

  // 🔁 Fetch takeout setup
  const {
    data: takeoutSetup,
    isLoading: isLoadingSetup,
    refetch: refetchSetup,
  } = useQuery({
    queryKey: ['takeout-setup'],
    queryFn: getTakeOut,
    select: (res) => res?.data?.result,
  });

  // 🔁 Fetch takeout overview
  const {
    data: takeoutOverview,
    isLoading: isLoadingOverview,
    refetch: refetchOverview,
  } = useQuery({
    queryKey: ['takeout-overview', reservationDate.start, reservationDate.end],
    queryFn: () =>
      getTakeoutOverview(reservationDate.start, reservationDate.end),
    select: (res) => res?.data?.result,
    enabled: !!reservationDate.start,
  });

  return {
    takeoutSetup,
    takeoutOverview,
    isLoading: isLoadingSetup,
    setupLoader: isLoadingOverview,
    reservationDate,
    handleUpdateDate,
    refetchSetup,
    refetchOverview,
  };
};

export default useTakeout;
