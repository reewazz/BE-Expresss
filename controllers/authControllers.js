import User from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

export const register = async (req,res)=> {

    const {name,email,password} = req.body

     try {

const existingUser =  await User.findOne({email})
if (existingUser){
    return res.status(500).json({message : "Email already registered"})
}

   const hashedPassword  = await bcrypt.hash(password,10)
   const createdUser = await User.create({name,email,password:hashedPassword});
    res.json({
        id:createdUser?._id,
        email:createdUser?.email,
        name : createdUser?.name
    })


  } catch (error) {
    console.error(error);
    res.sendStatus(400);
  }
}


export const login = async (req,res)=> {
    const {email,password} = req.body

    try{
        const user = await User.findOne({email})
        if (!user) {
    return res.status(500).json({message : "User not found"})

        }                                   
        const isMatch =   await bcrypt.compare(password,user.password)
        if (!isMatch) {
    return res.status(500).json({message : "Email or password is incorrect"})
        }
     
        const  token = jwt.sign(
                {
                    userId: user.id,
                    email: user.email
                },
                "mernclass", 
                { expiresIn: "1h" } 
            )
             res.json({message : "Authentication sucessful", token:token, user: {id:user?._id,
        email:user?.email,
        name : user?.name}})
        
    }
    catch (error){
   console.log(error)
    }
}