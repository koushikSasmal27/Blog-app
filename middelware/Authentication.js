const {generateJWTtoken,verifyJWTtoken}=require('../services/Authentication')

function chekForAuthentication(cookieName)
{
    return (req,res,next)=>{
        try {
            const token=req.cookies[cookieName];
            if(!token) return next();
            const payload=verifyJWTtoken(token);
            req.user=payload;
            next();
        } catch (error) {
            console.log(error)
            return next();
        }
        
    }
}

module.exports={chekForAuthentication}