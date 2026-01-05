import {createHmac} from "crypto"

const hmacProcess=async(value,key)=>{
    const result=createHmac("sha256",key).update(value).digest("hex");
    console.log(result);
    
    return result
}

export default hmacProcess