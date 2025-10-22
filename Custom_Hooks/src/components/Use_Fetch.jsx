import React, { useEffect, useState } from 'react'

function Use_Fetch(url, options = {}) {

    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchData = async () => {
        setLoading(true)
        try {
            const Api = await fetch(url, { ...options });
            const data = await Api.json();
            setData(data)
            setError(null)
            setLoading(false)
        }
        catch (e) {
            console.error(e)
            setLoading(false)
            setError(e)
        }

    }

    useEffect(() => {
        fetchData();
    }, [url])
    

    return {
                data, error, loading
    };
}

export default Use_Fetch