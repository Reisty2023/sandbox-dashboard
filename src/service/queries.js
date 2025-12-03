import { useQueries, useQuery } from "@tanstack/react-query";
import { getAllRestuarants, getBasicInfo, getDashboadTables, getDashboardOverview, getDashboardOverviewAnalysis, getDepositCharge, getEvent, getFloorPlan, getGallery, getGuestBook, getMenuCategories, getMenuList, getModifierCategories, getModifiers, getOfferings, getTakeoutOverview } from "./api";


export function useQueryAllRestaurants() {
  return useQuery({
    queryKey: ['restaurants'],
    queryFn: getAllRestuarants,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryAllBasicInfo() {
  return useQuery({
    queryKey: ['basic-info'],
    queryFn: getBasicInfo,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryOfferings() {
  return useQuery({
    queryKey: ['offerings'],
    queryFn: getOfferings,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryGallery() {
  return useQuery({
    queryKey: ['gallery'],
    queryFn: getGallery,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryExperience() {
  return useQuery({
    queryKey: ['experience'],
    queryFn: getEvent,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryGuestbook() {
  return useQuery({
    queryKey: ['guest-book'],
    queryFn: getGuestBook,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryMenuList() {
  return useQuery({
    queryKey: ['menu'],
    queryFn: getMenuList,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryMenuCategories() {
  return useQuery({
    queryKey: ['menu-categories'],
    queryFn: getMenuCategories,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}
export function useQueryModifierCategories() {
  return useQuery({
    queryKey: ['modifier-categories'],
    queryFn: getModifierCategories,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    onError: (error) => {
      console.error('Failed to fetch restaurants:', error);
    },
  });
}

export const useTakeoutOverview = (start, end) => {
  return useQuery({
    queryKey: ['takeout-overview', start, end || start],
    queryFn: () => getTakeoutOverview({ start, end }),
    enabled: !!start, // only run when `start` is defined
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useQueryGetFloorplan = () => {
  return useQuery({
    queryKey: ['floorplan'],
    queryFn: () => getFloorPlan(),
    staleTime: 5 * 60 * 1000, // 5 minutes
     select: (res) => res?.data?.result,
  });
};
export const useQueryGetModifiers = () => {
  return useQuery({
    queryKey: ['modifiers'],
    queryFn: () => getModifiers(),
    staleTime: 5 * 60 * 1000, // 5 minutes
     select: (res) => res?.data?.result,
  });
};



// DASHBOARD

// getDashboardOverviewAnalysis

export const useQueryDashboardAnalysis = (start, end,) => {
  return useQuery({
    queryKey: ['dashboard-overview', start, end || start],
    queryFn: () => getDashboardOverviewAnalysis( start, end,),
    enabled: !!start, 
    staleTime: 5 * 60 * 1000, // 5 minutes
     select: (res) => res?.data?.result,
  });
};
export const useQueryDashboardReservationList = (dayInterval) => {
  return useQuery({
    queryKey: ['dashboard-table', dayInterval],
    queryFn: () => getDashboadTables( dayInterval),
    enabled: !!dayInterval, 
    staleTime: 5 * 60 * 1000, // 5 minutes
     select: (res) => res?.data?.result,
  });
};
export const useQueryDashboardOverview = (start, end) => {
  return useQuery({
    queryKey: ['dashboard', start, end],
    queryFn: () => getDashboardOverview( start, end),
    enabled: !!start, 
    staleTime: 5 * 60 * 1000, // 5 minutes
     select: (res) => res?.data?.result[0],
  });
};
export const useQueryDepositCharge = () => {
  return useQuery({
    queryKey: ['deposit_charge', ],
    queryFn: () => getDepositCharge(),
    staleTime: 5 * 60 * 1000, // 5 minutes
     select: (res) => res?.data?.result,
  });
};