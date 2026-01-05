

const apiRequest=async(url="",postObj=null,errMsg=null)=>{

try{
       console.log(postObj);
  const res=await fetch(url, postObj)
 
  
  console.log(res);
  
  if(!res.ok){
    throw Error("please reload the app")    
  }

}catch(error){

  console.log(error.message);
  errMsg=error.message
  

}finally{
  return errMsg
}

}

export default apiRequest












