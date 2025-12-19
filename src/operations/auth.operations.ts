import { success } from "zod";
import User from "../models/User";
import { RegisterInput } from "../shared/validation/user.validation";
import bcrypt from "bcryptjs";

export const registerOperation = async (data: RegisterInput) => {
  const { name, email, password } = data;

  const exists = await User.findOne({ email });
  if (exists) {
    return { success: false, message: "Email already exists" };
  }



  const user = await User.create({
    name,
    email,
    password
  });

  return { success: true, user };
};
export const loginoperation = async({email,password}:
  {email: string;password:string}

)=>
{
  const user=await User.findOne({email});
  if(!user) return {success: false,message:"user not found"};
  if(user.password !== password)
    return{
  success: false ,message: "invalid pass"
};
return{
  success:true,
  user:{
    _id:user._id,
    name:user.name,
    email:user.email
  },
  token:"dummy-token"
};
}