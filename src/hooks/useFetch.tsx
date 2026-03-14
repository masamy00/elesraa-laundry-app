// hooks/useFetch.ts
import {useEffect, useState} from 'react';

type UseFetchState<T> = {
    data: T | null;
    error: Error | null;
    loading: boolean;
};

export function useFetch<T>(fetchFn: () => Promise<T>, deps: any[] = []) {
    const [state, setState] = useState<UseFetchState<T>>({
        data: null,
        error: null,
        loading: true,
    });

    useEffect(() => {
        let isMounted = true;

        const fetchData = async () => {
            setState({data: null, error: null, loading: true});
            try {
                const result = await fetchFn();
                if (isMounted) {
                    setState({data: result, error: null, loading: false});
                }
            } catch (error) {
                if (isMounted) {
                    setState({data: null, error: error as Error, loading: false});
                }
            }
        };

        fetchData();

        return () => {
            isMounted = false;
        };
    }, deps); // re-run when deps change

    return state;
}
