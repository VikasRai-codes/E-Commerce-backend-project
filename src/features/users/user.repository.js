import mongoose from "mongoose";
import { userSchema } from "./user.schema.js";
import { ApplicationError } from "../../errorHandling/applicationErrorHandling.js";

const UserModel = mongoose.model('user', userSchema);

export default class UserRepository {

    async resetPassword(userId, hashedPassword){
        try{
            let user = await UserModel.findById(userId);
            if(user){
                user.password=hashedPassword;
                user.save();
            }else{
                throw new Error("No such user found");
            }
            
        } catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async signUp(user){
        try{
            // create instance of modele
            const newUser = new UserModel(user);
            await newUser.save();
            return newUser;
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async signIn(email, password){
        try{
            return await UserModel.findOne({email, password})
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }

    }

    async findByEmail(email){
        try{
            return await UserModel.findOne({email})
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }

    }
}