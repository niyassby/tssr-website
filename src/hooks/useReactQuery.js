"use client";

import { apiService } from "@/lib/api/service";
import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";

// NOTE: the original hooks called `queryClient.invalidateQueries("hall-ticket")` (v4 string
// syntax, a no-op in v5) and `keepPreviousData: true` (removed in v5). Both were dead code and
// have been replaced/removed. Mutations simply return the API body; callers check `data.success`.

export const useDlHallTicket = () =>
  useMutation({ mutationFn: (data) => apiService.downloadHallTicket(data) });

export const useResultCheck = () =>
  useMutation({ mutationFn: (data) => apiService.getResult(data) });

export const useRequestAtc = () =>
  useMutation({ mutationFn: (data) => apiService.requestAtc(data) });

export const useVerifyCertificate = () =>
  useMutation({ mutationFn: (data) => apiService.verifyCertificate(data) });

export const useATCVerifyCertificate = () =>
  useMutation({ mutationFn: (data) => apiService.verifyATC(data) });

export const useAllCourse = () =>
  useQuery({
    queryKey: ["courses"],
    queryFn: () => apiService.getCourses(),
    placeholderData: keepPreviousData,
  });

/** @param {object} [initialData] server-fetched data (SSR) used to hydrate the cache */
export const useAllGalleryPost = (initialData) =>
  useQuery({
    queryKey: ["gallery"],
    queryFn: () => apiService.getAllPost(),
    initialData: initialData ?? undefined,
    placeholderData: keepPreviousData,
  });

/** @param {object} [initialData] server-fetched data (SSR) used to hydrate the cache */
export const useAllEvents = (initialData) =>
  useQuery({
    queryKey: ["events"],
    queryFn: () => apiService.getAllEvents(),
    initialData: initialData ?? undefined,
    placeholderData: keepPreviousData,
  });

export const useStudentEligibility = () =>
  useMutation({ mutationFn: (data) => apiService.getStudentEligibility(data) });

export const useRegisterEvent = () =>
  useMutation({ mutationFn: (data) => apiService.registerEvent(data) });

export const useVerifyEventPassword = () =>
  useMutation({ mutationFn: (data) => apiService.verifyEventPassword(data) });

export const useUpdateEventRecord = () =>
  useMutation({ mutationFn: (data) => apiService.updateEventRecord(data) });

export const useGetOneEventRecord = (id) =>
  useQuery({
    queryKey: ["event-record", id],
    queryFn: () => apiService.getOneEventRecord(id),
    enabled: Boolean(id),
  });
