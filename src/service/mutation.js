import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createDepositCharge,
  createMenuList,
  createModifierCategory,
  createModifiers,
  deleteCategory,
  deleteDepositCharge,
  editDepositCharge,
  updateMenu,
  updateModifier,
} from './api';

export function useCreateMenuMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      Menu,
      Des,
      Price,
      newCategory,
      selectedFile,
      categoryID,
      ModifierIds,
    }) =>
      createMenuList(
        Menu,
        Des,
        Price,
        newCategory,
        selectedFile,
        categoryID,
        ModifierIds,
      ),

    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['menu'] });
        queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
      }
    },
  });
}
export function useCreateModifierCategoryMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ name }) => createModifierCategory(name),

    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['modifier-categories'] });
      }
    },
  });
}

export function useEditMenuMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      Menu,
      Des,
      Price,
      newCategory,
      categoryID,
      isAvailable,
      image,
      menuId,
      ModifierIds,
    }) =>
      updateMenu(
        Menu,
        Des,
        Price,
        newCategory,
        categoryID,
        isAvailable,
        image,
        menuId,
        ModifierIds,
      ),

    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['menu'] });
        queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
      }
    },
  });
}
export function useEditModifierMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      name,
      description,
      price,
      categoryId,
      isAvailable,
      isRequired,
      id,
    }) =>
      updateModifier(
        name,
        description,
        price,
        categoryId,
        isAvailable,
        isRequired,
        id,
      ),

    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['modifiers'] });
      }
    },
  });
}
export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => deleteCategory(id),

    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['menu'] });
        queryClient.invalidateQueries({ queryKey: ['menu-categories'] });
      }
    },
  });
}

export function useCreateModifiers() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      name,
      description,
      price,
      categoryId,
      isAvailable,
      isRequired,
    }) =>
      createModifiers(
        name,
        description,
        price,
        categoryId,
        isAvailable,
        isRequired,
      ),
    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['modifiers'] });
      }
    },
  });
}
export function useCreateDepositCharge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      depositType,
      depositAmount,
      partySizeThreshold,
      compareSize,
      appliesToTime,
      startTime,
      endTime,
      floorPlanIds,
      days,
      depositBased,
      refundIfCancelledBeforeHours,
      previewSummary,
    
    }) =>
      createDepositCharge(
        depositType,
        depositAmount,
        partySizeThreshold,
        compareSize,
        appliesToTime,
        startTime,
        endTime,
        floorPlanIds,
        days,
        depositBased,
        refundIfCancelledBeforeHours,
        previewSummary,
       
      ),
    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['deposit_charge'] });
      }
    },
  });
}
export function useEditDepositCharge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      depositType,
      depositAmount,
      partySizeThreshold,
      compareSize,
      appliesToTime,
      startTime,
      endTime,
      floorPlanIds,
      days,
      depositBased,
      refundIfCancelledBeforeHours,
      previewSummary,
       reservationDepositId
    }) =>
      editDepositCharge(
        depositType,
        depositAmount,
        partySizeThreshold,
        compareSize,
        appliesToTime,
        startTime,
        endTime,
        floorPlanIds,
        days,
        depositBased,
        refundIfCancelledBeforeHours,
        previewSummary,
         reservationDepositId
      ),
    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['deposit_charge'] });
      }
    },
  });
}
export function useDeleteDepositCharge() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }) => deleteDepositCharge(id),
    onSuccess: (res) => {
      if (res?.data?.status) {
        queryClient.invalidateQueries({ queryKey: ['deposit_charge'] });
      }
    },
  });
}
