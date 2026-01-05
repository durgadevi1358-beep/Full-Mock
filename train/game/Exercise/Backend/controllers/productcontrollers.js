import productSchema from "../models/productSchemas.js";



const fetchingData=async(req,res)=>{

            const data=productSchema.create();

            data.save()
            res.json({success:true,message:data})

}


export {fetchingData}
















