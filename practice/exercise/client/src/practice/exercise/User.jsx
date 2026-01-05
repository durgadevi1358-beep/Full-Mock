import React, { useEffect } from 'react'
import { fetchUsers } from '../redux/UserSlice'
import { useDispatch, useSelector } from 'react-redux'

function User() {

    const fetchData=useSelector((state)=>state.User)
    
    const dispatch=useDispatch();

    useEffect(()=>{
        dispatch(fetchUsers())
    },[])

  return (
    <div>
        {fetchData.loading && <p>Loading...</p>}
        {!fetchData.loading  && fetchData.error && <p> {fetchData.error}</p>}
        <ul>
            {
                !fetchData.loading && !fetchData.error && fetchData.User.length!==0 && fetchData.User.map((user,i)=>{
                    return <li key={i}>
                        <span>{user.id} : </span> <span>{user.name}</span>
                    </li>
                })
            }
        </ul>
    </div>
  )
}

export default User





