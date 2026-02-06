const jwt = require('jsonwebtoken');
const secret="koushik@123";
function generateJWTtoken(user)
{
    const payload={_id:user._id,email:user.email,profileImgUrl:user.profileImgUrl,role:user.role,name:user.fullName};
    const token=jwt.sign(payload,secret);
    return token;
}

function verifyJWTtoken(token)
{
    const payload=jwt.verify(token,secret);
    return payload;
}

module.exports={generateJWTtoken,verifyJWTtoken};