import React, { useEffect, useState } from 'react'

function ApiData() {

    const [userList, setUserList] = useState([])
    const [pending, setPending] = useState(true)

    useEffect(() => {

        const FetchData = async () => {
            try {
                const Api = await fetch('https://dummyjson.com/users')
                const data = await Api.json();
                setUserList(data.users)
                setPending(false)
            }
            catch (error) {
                console.error(error)
                setPending(false)
            }
        }
        FetchData();
    }, [])

    console.log(userList)


    if (pending) {
        return (
            <h1>Fetching users! Please wait</h1>
        )
    }


    return (
        <>
            <h1>All Users Api data</h1>
            <ul>
                {
                    userList.map((data) => {
                        return (
                            <li key={data.id}>
                                {
                                    data.firstName + ' ' + data.lastName
                                }
                            </li>
                        )
                    })
                }
            </ul>
        </>
    )
}

export default ApiData