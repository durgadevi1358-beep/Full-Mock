import POST from "../models/postSchema.js";
import {createPostSchema} from "../middlewares/validator.js"
export const allPosts = async (req, res) => {
  const { page } = req.query;

  const postPerPage = 10;

  try {
    let pageNum = 0;

    if (page <= 1) {
      pageNum = 0;
    } else {
      pageNum = page - 1;
    }

    const result = await POST.find()
      .sort({ createdAt: -1 })
      .skip(pageNum * postPerPage)
      .limit(postPerPage)
      .populate({ path: "userId", select: "email" });

    res.status(200).json({ success: true, message: "posts", data: result });
  } catch (error) {
    console.log(error.message);
  }
};

export const createPost = async (req, res) => {
  const { title, description } = req.body;

  const { userId } = req.user;

  try {

      const {error,value} = createPostSchema.validate({
        title,description,userId
      })

      if(error){
        return res.status(401).json({success:false,message:error.details[0].message})
      }
      const result=await POST.create({title,description,userId})

        res.status(202).json({ success: true, message: "created", data: result });

  } catch (error) {
    console.log(error);
  }
};


export const getPost = async (req, res) => {
  const { _id } = req.query;

  try {
    
     const existingPost=await POST.findOne({_id}).populate({ path: "userId", select: "email" });   


     if(!existingPost){
        res.status(400).json({success:false,message:"post unavailable"})
     }

       res.status(202).json({ success: true, message: "get single post", data:existingPost });

  } catch (error) {
    console.log(error.message);
    
  }

}


export const updatePost = async (req, res) => {

      const { _id } = req.query;
  const { title, description } = req.body;
  const { userId } = req.user;

  try {

      const {error,value} = createPostSchema.validate({
        title,description,userId
      })

      if(error){
        return res.status(401).json({success:false,message:error.details[0].message})
      }      
       const existingPost=await POST.findOne({_id})  
     if(!existingPost){
        res.status(404).json({success:false,message:"post unavailable"})
     }  
     
       if(existingPost.userId.toString() !== userId){
         res.status(402).json({success:false,message:"Unauthorized "})
       }

       existingPost.title=title,
       existingPost.description=description;
       const result =await existingPost.save()

 res.status(200).json({ success: true, message: "updated", data:result });
    }catch(error){
        console.log(error.message);
        
    }

}


export const deletePost = async (req, res) => {

         const { _id } = req.query;
 
  const { userId } = req.user;

    try {
   
        const existingPost=await POST.findOne({_id});
        
        if(!existingPost){
        res.status(404).json({success:false,message:"post unavailable"})
     }  
     
       if(existingPost.userId.toString() !== userId){
         res.status(402).json({success:false,message:"Unauthorized "})
       }

     const result= await POST.deleteOne({_id})

      res.status(200).json({ success: true, message: "deleted", data:result });

        
    } catch (error) {
        console.log(error.message);
        
    }


}


