import userModel from "./user.model.js";
import jwt from 'jsonwebtoken';
import UserRepository from "./user.repository.js";
import bcrypt from 'bcrypt';
// import {ApplicationError} from "../../errorHandling/applicationErrorHandling.js"

export default class userController{
    constructor(){
        this.userRepositer = new UserRepository();
    }

    async signUp(req, res){
        try{
            const {name, email, password, type} = req.body;
            const passwordHash = await bcrypt.hash(password, 12);
            const user  = new userModel(name, email, passwordHash, type)
            await this.userRepositer.signUp(user);
            return res.status(200).send(user); 
        }catch(err){
            return res.status( ).send(err.message); 
        }    
    }

    async signIn(req, res){
        try{
              const user = await this.userRepositer.findByEmail(req.body.email)
            // const user = await this.userRepositer.checkByEmail(req.body.email);
            // console.log(user)
            if(!user){
                res.status(400).send("Incorrect Credantial");
            }else{
               const match = await bcrypt.compare(req.body.password, user.password);
               if(match){
                let token = jwt.sign(
                    {
                        usrId: user._id, 
                        email: user.email
                    },
                        'CuTAYHs7lBMzlUZ3SIikF3GwdrUCHYpN',
                    {
                        expiresIn: '1h',
                    }
                )
                return res.status(200).send(token)
               }else{
                res.status(400).send("Incorrect Credantial");
               }
            }
        }catch(err){
            res.status(err.code).send(err.message); 
        }  
    }

    async resetPassword(req, res, next){
        const {newPassword} = req.body;
        console.log(newPassword)
        const hashedPassword = await bcrypt.hash(newPassword, 12)
        const userId = req.userId;
        try{
          await this.userRepositer.resetPassword(userId, hashedPassword)
          res.status(200).send("Password is updated");
        }catch(err){
          console.log(err);
          console.log("Passing error to middleware");
          next(err);
        }
      }
}