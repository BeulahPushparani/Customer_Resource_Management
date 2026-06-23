const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async(req,res)=>{

try{

const {email,password}
=
req.body;

const user =
await User.findOne({email});

if(!user){

return res.status(404).json({
message:"User Not Found"
});

}

const match =
await bcrypt.compare(
password,
user.password
);

if(!match){

return res.status(400).json({
message:"Wrong Password"
});

}

const token =
jwt.sign(
{
id:user._id
},
process.env.JWT_SECRET,
{
expiresIn:"7d"
}
);

res.json({
token,
message:"Login Successful"
});

}
catch(error){

res.status(500).json(error);

}

}