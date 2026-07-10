import { ApplicationError } from "../../errorHandling/applicationErrorHandling.js";
import { getDB } from "../../mongodb/mongodb.connection.js";

export default class userModel{
    constructor(name, email, password, type, id){
        this.name = name;
        this.email = email;
        this.password = password;
        this.type = type;
        this._id = id;
    }

    // static async createUser(name , email, password, type){
    //    try{
    //     //1. get the database.
    //     let db = getDB();

    //     //2. get the collection.
    //     let collection = db.collection('users');

    //     //3. create new user object.
    //     const newUser = new userModel(name, email, password, type);

    //     //4. insert into document.
    //     await collection.insertOne(newUser);

    //     return newUser;
    //    }catch(err){
    //     throw new applicationError("something went wrong please try again!", 500);
    //    }
    // }

    static userCheck(email, password){
        const user = users.find((user)=> user.email == email && user.password == password)
        return user;
    }

    static userlist(){
        return users;
    }
}

let users = [
        new userModel(1,"Vikas Rai", "seller@gmail.com", "seller", "seller"),
        new userModel(2,"john Doe", "customer@gmail.com", "custormer", "custormer"),
]; 