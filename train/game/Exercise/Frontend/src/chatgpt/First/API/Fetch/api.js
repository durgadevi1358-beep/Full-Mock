
 const api=async(url="",reqMthod=null,errMsg=null)=>{
    try {
              
        const response=await fetch(url, reqMthod)
        console.log(response);
        
        if(!response.ok){
            throw Error ("Please Reload the Page")
        }

    } catch (error) {
        
        errMsg=error.message

    }finally{
        return errMsg
    }
}


export default api
