import mongoose from "mongoose";

export const userShema = new mongoose.Schema({
    name: String,
    email: {type:String, unique:true},
    password: String,
    type:{type:String, enum:['customer', 'seller']}
}); 