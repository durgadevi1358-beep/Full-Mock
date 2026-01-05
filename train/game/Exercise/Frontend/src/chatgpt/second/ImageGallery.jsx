import axios from 'axios'
import React, { useEffect, useState } from 'react'

function ImageGallery() {

const [image,setImage]=useState("")
const [selectedId,setSelectedId]=useState("")
    useEffect(()=>{

        const fetchImage=async()=>{
            try {
                let photos=await axios.get("https://fakestoreapi.com/products")

                setImage(photos.data)
                
            } catch (error) {
                console.log(error.message);
                
            }
        }
        fetchImage()

    },[])


   

  return (
   <>
    <div>        
        <ul>
       {
        image&& image.map((imge,i)=>{
            return<li key={i} className=' border-2 w-40 h-40'>
                <img src={imge.image} className={`w-full h-full ${selectedId===imge.id?"border-black border-2":""}`} 
                 alt={imge.title} onClick={()=>setSelectedId(imge.id)}/>
            </li>
        })
       }
</ul>
    </div>
   
   </>
  )
}

export default ImageGallery




