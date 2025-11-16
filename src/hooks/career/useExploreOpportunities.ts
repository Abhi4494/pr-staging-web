import { useState, useEffect, useRef, useCallback } from "react";
import { useDebounce } from "../useDebounce";
import {
  API_Job_Departments,
  API_Job_Listing,
  API_Job_Locations,
  API_Job_Roles,
} from "@/interfaces";
import {
  fetchJobDepartments,
  fetchJobList,
  fetchJobLocations,
  fetchJobRoles,
} from "@/lib/career/api";
import { Option, SetState } from "@/types";

// Hook parameters interface
interface UseFetchExploreOpportunities {
  page?: number;
  pageSize?: number;
  debounceMs?: number;
  setLoading?: SetState<boolean>;
  setTotalPages?: SetState<number>;
  query?: string;
  departmentId?: string;
  roleId?: string;
  locationId?: string;
  careerId?: string;
}

interface UseFetchExploreOpportunitiesResult<T> {
  data: T[];
}
// Hook parameters interface
interface UseFetchJobRoles {
  page?: number;
  pageSize?: number;
  debounceMs?: number;
  setLoading?: SetState<boolean>;
  setTotalPages?: SetState<number>;
  query?: string;
}

interface UseFetchJobRolesResult<T> {
  data: T[];
}
// Hook parameters interface
interface UseFetchJobLocations {
  page?: number;
  pageSize?: number;
  debounceMs?: number;
  setLoading?: SetState<boolean>;
  setTotalPages?: SetState<number>;
  query?: string;
}

interface UseFetchJobLocationsResult<T> {
  data: T[];
}
// Hook parameters interface
interface UseFetchJobDepartments {
  page?: number;
  pageSize?: number;
  debounceMs?: number;
  setLoading?: SetState<boolean>;
  setTotalPages?: SetState<number>;
  query?: string;
}

interface UseFetchJobDepartmentsResult<T> {
  data: T[];
}

export function useFetchExploreOpportunities({
  page,
  pageSize,
  debounceMs = 300,
  setLoading,
  setTotalPages,
  query = "",
  departmentId = "",
  roleId = "",
  locationId = "",
}: UseFetchExploreOpportunities): UseFetchExploreOpportunitiesResult<API_Job_Listing> {
  const [data, setData] = useState<API_Job_Listing[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const isParamsAvailable = page || pageSize;

  const fetchProducts = useCallback(
    async (
      query: string,
      departmentId: string,
      roleId: string,
      locationId: string,
      currentPage?: number,
      currentPageSize?: number
    ) => {
      setLoading?.(true);

      const controller = new AbortController();
      const signal = controller.signal;

      // Abort previous request if exists
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      controllerRef.current = controller;

      try {
        const apiParams = {
          page: currentPage || "",
          limit: currentPageSize || "",
        };

        const apiBody = {
          search_text: query,
          department_id: departmentId, // pass comman seprated value for multiple
          role_id: roleId, // pass comman seprated value for multiple
          location_id: locationId, // pass comman seprated value for multiple
        };

        const response = await fetchJobList(
          apiBody,
          isParamsAvailable ? apiParams : undefined,
          signal
        );

        if (signal.aborted) return;

        if (response && response.statusCode === 200) {
          setData(response.data);
          setTotalPages?.(response.totalPages);
        } else {
          setData([]);
          setTotalPages?.(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching Blogs:", err);
        setData([]);
        setTotalPages?.(0);
      } finally {
        setLoading?.(false);
      }
    },
    []
  );

  // Debounced version of fetchProducts
  const debouncedFetch = useDebounce(fetchProducts, debounceMs);

  // Trigger fetch when dependencies change
  useEffect(() => {
    debouncedFetch(query, departmentId, roleId, locationId, page, pageSize);
  }, [debouncedFetch, query, departmentId, roleId, locationId, page, pageSize]);

  return {
    data,
  };
}

export function useFetchJobRoles({
  page,
  pageSize,
  debounceMs = 0,
  setLoading,
  setTotalPages,
  query = "",
}: UseFetchJobRoles): UseFetchJobRolesResult<Option> {
  const [data, setData] = useState<Option[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const isParamsAvailable = page || pageSize;

  const fetchProducts = useCallback(
    async (query: string, currentPage?: number, currentPageSize?: number) => {
      setLoading?.(true);

      const controller = new AbortController();
      const signal = controller.signal;

      // Abort previous request if exists
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      controllerRef.current = controller;

      try {
        const apiParams = {
          page: currentPage || "",
          limit: currentPageSize || "",
        };

        const apiBody = {
          search_text: query,
        };

        const response = await fetchJobRoles(
          apiBody,
          isParamsAvailable ? apiParams : undefined,
          signal
        );

        if (signal.aborted) return;

        if (response && response.statusCode === 200) {
          setData(
            response.data.map((data: API_Job_Roles) => {
              return {
                id: Number(data.id),
                label: data.role_name,
                value: data.role_name,
              };
            })
          );
          setTotalPages?.(response.totalPages);
        } else {
          setData([]);
          setTotalPages?.(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching Blogs:", err);
        setData([]);
        setTotalPages?.(0);
      } finally {
        setLoading?.(false);
      }
    },
    []
  );

  // Debounced version of fetchProducts
  const debouncedFetch = useDebounce(fetchProducts, debounceMs);

  // Trigger fetch when dependencies change
  useEffect(() => {
    debouncedFetch(query, page, pageSize);
  }, [debouncedFetch, query, page, pageSize]);

  return {
    data,
  };
}
export function useFetchJobLocations({
  page,
  pageSize,
  debounceMs = 0,
  setLoading,
  setTotalPages,
  query = "",
}: UseFetchJobLocations): UseFetchJobLocationsResult<Option> {
  const [data, setData] = useState<Option[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const isParamsAvailable = page || pageSize;

  const fetchProducts = useCallback(
    async (query: string, currentPage?: number, currentPageSize?: number) => {
      setLoading?.(true);

      const controller = new AbortController();
      const signal = controller.signal;

      // Abort previous request if exists
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      controllerRef.current = controller;

      try {
        const apiParams = {
          page: currentPage || "",
          limit: currentPageSize || "",
        };

        const apiBody = {
          search_text: query,
        };

        const response = await fetchJobLocations(
          apiBody,
          isParamsAvailable ? apiParams : undefined,
          signal
        );

        if (signal.aborted) return;

        if (response && response.statusCode === 200) {
          setData(
            response.data.map((data: API_Job_Locations) => {
              return {
                id: Number(data.id),
                label: data.location_name,
                value: data.location_name,
              };
            })
          );
          setTotalPages?.(response.totalPages);
        } else {
          setData([]);
          setTotalPages?.(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching Blogs:", err);
        setData([]);
        setTotalPages?.(0);
      } finally {
        setLoading?.(false);
      }
    },
    []
  );

  // Debounced version of fetchProducts
  const debouncedFetch = useDebounce(fetchProducts, debounceMs);

  // Trigger fetch when dependencies change
  useEffect(() => {
    debouncedFetch(query, page, pageSize);
  }, [debouncedFetch, query, page, pageSize]);

  return {
    data,
  };
}
export function useFetchJobDepartments({
  page,
  pageSize,
  debounceMs = 0,
  setLoading,
  setTotalPages,
  query = "",
}: UseFetchJobDepartments): UseFetchJobDepartmentsResult<Option> {
  const [data, setData] = useState<Option[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const isParamsAvailable = page || pageSize;

  const fetchProducts = useCallback(
    async (query: string, currentPage?: number, currentPageSize?: number) => {
      setLoading?.(true);

      const controller = new AbortController();
      const signal = controller.signal;

      // Abort previous request if exists
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      controllerRef.current = controller;

      try {
        const apiParams = {
          page: currentPage || "",
          limit: currentPageSize || "",
        };

        const apiBody = {
          search_text: query,
        };

        const response = await fetchJobDepartments(
          apiBody,
          isParamsAvailable ? apiParams : undefined,
          signal
        );

        if (signal.aborted) return;

        if (response && response.statusCode === 200) {
          setData(
            response.data.map((data: API_Job_Departments) => {
              return {
                id: Number(data.id),
                label: data.department_name,
                value: data.department_name,
              };
            })
          );
          setTotalPages?.(response.totalPages);
        } else {
          setData([]);
          setTotalPages?.(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching Blogs:", err);
        setData([]);
        setTotalPages?.(0);
      } finally {
        setLoading?.(false);
      }
    },
    []
  );

  // Debounced version of fetchProducts
  const debouncedFetch = useDebounce(fetchProducts, debounceMs);

  // Trigger fetch when dependencies change
  useEffect(() => {
    debouncedFetch(query, page, pageSize);
  }, [debouncedFetch, query, page, pageSize]);

  return {
    data,
  };
}

// Fill the form Hook

export function useFetchOpportunity({
  page,
  pageSize,
  debounceMs = 300,
  setLoading,
  setTotalPages,
  query = "",
  departmentId = "",
  roleId = "",
  locationId = "",
  careerId = "",
}: UseFetchExploreOpportunities): UseFetchExploreOpportunitiesResult<API_Job_Listing> {
  const [data, setData] = useState<API_Job_Listing[]>([]);
  const controllerRef = useRef<AbortController | null>(null);

  const isParamsAvailable = page || pageSize;

  const fetchProducts = useCallback(
    async (
      query: string,
      departmentId: string,
      roleId: string,
      locationId: string,
      careerId: string,
      currentPage?: number,
      currentPageSize?: number
    ) => {
      setLoading?.(true);

      const controller = new AbortController();
      const signal = controller.signal;

      // Abort previous request if exists
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
      controllerRef.current = controller;

      try {
        const apiParams = {
          page: currentPage || "",
          limit: currentPageSize || "",
        };

        const apiBody = {
          search_text: query,
          department_id: departmentId, // pass comman seprated value for multiple
          role_id: roleId, // pass comman seprated value for multiple
          location_id: locationId, // pass comman seprated value for multiple
          CareerID: careerId, // pass comman seprated value for multiple
        };

        const response = await fetchJobList(
          apiBody,
          isParamsAvailable ? apiParams : undefined,
          signal
        );

        if (signal.aborted) return;

        if (response && response.statusCode === 200) {
          setData(response.data);
          setTotalPages?.(response.totalPages);
        } else {
          setData([]);
          setTotalPages?.(0);
        }
      } catch (err) {
        if (signal.aborted) return; // ignore abort errors
        console.error("Error fetching Blogs:", err);
        setData([]);
        setTotalPages?.(0);
      } finally {
        setLoading?.(false);
      }
    },
    []
  );

  // Debounced version of fetchProducts
  const debouncedFetch = useDebounce(fetchProducts, debounceMs);

  // Trigger fetch when dependencies change
  useEffect(() => {
    debouncedFetch(
      query,
      departmentId,
      roleId,
      locationId,
      careerId,
      page,
      pageSize
    );
  }, [
    debouncedFetch,
    query,
    departmentId,
    roleId,
    locationId,
    careerId,
    page,
    pageSize,
  ]);

  return {
    data,
  };
}
