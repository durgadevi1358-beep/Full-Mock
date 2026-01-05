
import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Page() {

    const [Post, setPosts] =useState([]);
    const [Page,setPage] =useState(1);
    const [totalPages,setTotalPages] =useState(0)
 
    let limit=20;
    useEffect(()=>{
        try {
           const fetchedData=async()=>{
              const fetchPost=await axios(`https://jsonplaceholder.typicode.com/comments?_page=${Page}&_limit=${limit}`);
                  console.log(fetchPost.data)
              setPosts(fetchPost.data);
              const totalCount=fetchPost.headers["x-total-count"];
              const count=Math.ceil(totalCount/2)
              setTotalPages(totalCount);              
        }
      
       fetchedData();
      }catch (error) {
            console.log(error);
            
        }
                
    },[Page])


  return (
    <>
    <div>
      <ul>
       {
        Post && Post.map((post)=>{
          return <li>{post.name}</li>
        })
       }
       </ul>
       <div>
         <button onClick={()=>setPage(prev=>prev-1)}>Prev</button> <span>{Page} of {totalPages}</span>
          <button  onClick={()=>setPage(prev=>prev+1)}>Next</button>
       </div>
       </div>
    </>
  )
}

export default Page







