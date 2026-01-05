import React, { useState } from 'react'
import upload from "../assets/uploadImg.png"


function Uploadimage() {

const [file , setFile] =useState("")

   async function handleFileUpload(e)
    {
        const files=e.target.files[0];
        if(!files){
            return
        }
        const data=new FormData();

       data.append("file",files)
       data.append("upload_preset","First_Cloud_use");
       data.append("cloud_name","druoxbmep")

      const res=  await fetch("https://api.cloudinary.com/v1_1/druoxbmep/image/upload",{
            method:"POST",
            body:data
        })

        const uploadImgURL=await res.json();
              setFile(uploadImgURL.url)
       
    }

  return (

    <>
       <div className='p-2 flex flex-col m-4 '>
        <div className='p-2 border flex flex-col justify-between items-center'>
            <div className=' p-2'>
            <img src={upload} alt="image"/>
            </div>
             <input type='file' className='file-input ' onChange={handleFileUpload} />
        </div>
          
          <div className='m-5' >
            <img src={file} alt="photo" />
          </div>
       </div>
    </>
    
  )
}

export default Uploadimage






