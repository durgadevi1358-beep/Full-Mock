import jwt from "jsonwebtoken";

const identifier = async (req, res, next) => {
  let token = req.headers.authorization || req.cookies["Authorization"];

  if (!token) {
    return res.status(401).json({ success: false, message: "unAuthorized" });
  }


  try {
    const userToken = token.split(" ")[1];
       
    const verifyToken =  jwt.verify(userToken, process.env.JWT_SECRET);
         
    if (verifyToken) {
      req.user = verifyToken;
      next();
    } else {
      throw new Error("error in the token");
    }
  } catch (error) {
    console.log(error.message);
  }
};

export default identifier;
