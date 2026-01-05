import React, { useEffect, useState } from 'react'

function Pagee() {


   let [currentPage,setCurrentPage] =useState(1);
 
   const items=Array.from({length:100}, (_,i)=> `items ${i+1}`)

   console.log(items);
   const totalPages=parseInt(items.length/10)

   const perPage=10
   
   let lastIndex=currentPage*perPage;
   let startIndex=lastIndex-perPage;
   let data=items.slice(startIndex,lastIndex)
console.log(data);




  return (
    <>
     <div>
        <div>
            <ul>{
            data && data.map((item,i)=>{
              return <li key={i}>
                    {item}
              </li>
            })
           
            }
            </ul>
        </div>
        <div>
            <p><button disabled={currentPage==1} onClick={()=>setCurrentPage(prev=>prev-1)}>Previous Page</button>
              
                {
                   new Array(totalPages).fill(0).map((_,i)=>{
                        return <button onClick={()=>setCurrentPage(i+1)}>{i+1}</button>
                    })
                }
            
              <button disabled={currentPage==totalPages} onClick={()=>setCurrentPage(prev=>prev+1)}>Next Page</button>
            </p>
        </div>
     </div>
    </>
   
  )


}

export default Pagee






