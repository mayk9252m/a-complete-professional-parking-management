import { useEffect, useState } from "react";
import { api } from "../services/api.js";

export function useApiData(path, fallback) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api(path)
      .then((result) => mounted && setData(result))
      .catch(() => mounted && setData(fallback))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [path]);

  return { data, loading };
}
