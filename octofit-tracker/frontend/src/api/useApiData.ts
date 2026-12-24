import { useEffect, useState } from 'react';

export function useApiData<T>(path: string, loadJson: (path: string) => Promise<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(undefined);
    loadJson(path).then((result) => {
      if (active) setData(result);
    }).catch((requestError: unknown) => {
      if (active) setError(requestError instanceof Error ? requestError.message : 'Unknown request error');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [path, loadJson]);

  return { data, error, loading };
}
