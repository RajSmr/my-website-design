import { useState, useEffect } from 'react';

export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  let cancelled = false;
  setLoading(true);
  setError(null);

  fetchFn()
    .then((res) => {
      if (!cancelled) {
        setData(res.data.results || res.data);
      }
    })
    .catch((err) => {
      if (!cancelled) {
        setError(err.response?.data?.detail || "Something went wrong. Please try again.");
      }
    })
    .finally(() => {
      if (!cancelled) setLoading(false);
    });

  return () => {
    cancelled = true;
  };
}, 
deps);}
