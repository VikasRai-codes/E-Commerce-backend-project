import mongoose from "mongoose";

const url = 'mongodb://localhost:27017/eComdb';

export const connectUsingMongoose = async()=>{

    try{
        await mongoose.connect(url,{
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Database connecting using mongoose")
    }catch(err){
        console.log("Error while connecting DB")
        console.log(err);
    }
    
}