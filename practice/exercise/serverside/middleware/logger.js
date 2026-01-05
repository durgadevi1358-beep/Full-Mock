

const logger = (req, res, next) => {    

    
    const method=req.method;
    const url=req.originalUrl;
    const time=new Date().toISOString();

    console.log(method,url,time);
    next();
}   //middleware

export default logger;  