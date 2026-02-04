import { fetchSeoData } from "@/lib/seo-data/api";
import { ApiBody, ApiParams } from "@/types";
import { useState, useEffect } from "react";

// Type definitions for the API response
// interface ApiBody {
//   slug: string;
// }

// interface ApiResponse {
//   statusCode: number;
//   data: {
//     page_name: string | null;
//   };
// }

interface UsePageH1TextResult {
  h1Text: string;
  loading: boolean;
  error: string | null;
}

// Custom hook to fetch the H1 text for a page
export const usePageH1Text = (
  body: ApiBody,
  defaultH1Text: string,
  params?: ApiParams,
  signal?: AbortSignal,
): UsePageH1TextResult => {
  const [h1Text, setH1Text] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchH1Text = async () => {
      try {
        setLoading(true);
        setError(null);

        // Assuming fetchSeoData is an API utility function that makes the request
        const response = await fetchSeoData(body, params, signal);

        if (
          response === null ||
          response.statusCode !== 200 ||
          !response.data ||
          response.data.page_name === null ||
          response.data.page_name === undefined
        ) {
          setH1Text(defaultH1Text);
        } else {
          setH1Text(response.data.page_name);
        }
      } catch (err) {
        console.log(err);
        setError("Failed to fetch H1 text");
      } finally {
        setLoading(false);
      }
    };

    fetchH1Text();
  }, []);

  return { h1Text, loading, error };
};
