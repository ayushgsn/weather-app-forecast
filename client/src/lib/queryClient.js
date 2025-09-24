import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey, signal }) => {
        const res = await fetch(queryKey[0], {
          signal,
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          if (res.status >= 500) {
            throw new Error(`${res.status}: ${res.statusText}`);
          }

          throw new Error(`${res.status}: ${await res.text()}`);
        }

        if (res.headers.get("content-type")?.includes("application/json")) {
          return res.json();
        } else {
          return res.text();
        }
      },
    },
    mutations: {
      mutationFn: async ({ url, method = "POST", data, headers = {} }) => {
        const res = await fetch(url, {
          method,
          headers: {
            "Content-Type": "application/json",
            ...headers,
          },
          body: data ? JSON.stringify(data) : undefined,
        });

        if (!res.ok) {
          if (res.status >= 500) {
            throw new Error(`${res.status}: ${res.statusText}`);
          }

          throw new Error(`${res.status}: ${await res.text()}`);
        }

        if (res.headers.get("content-type")?.includes("application/json")) {
          return res.json();
        } else {
          return res.text();
        }
      },
    },
  },
});

export const apiRequest = (url, options = {}) => {
  const { data, ...fetchOptions } = options;
  return queryClient.getMutationDefaults().mutationFn({
    url,
    data,
    ...fetchOptions,
  });
};