import { getDB } from "../../mongodb/mongodb.connection.js";
import { ApplicationError } from "../../errorHandling/applicationErrorHandling.js"
import { ObjectId } from "mongodb";

export default class CartRepository{

    async add(userId, productId, qty){
        try{
            const db = getDB();
            const id = await this.getNextId(db)
            const collection = db.collection('cart');
            return await collection.updateOne(
                {productId: new ObjectId(productId), userId: new ObjectId(userId)},
                {$setOnInsert:{_id:id}, $inc:{qty:parseInt(qty)}},
                {upsert: true} 
                )
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async getUserCart(userId){
        try{
            const db = getDB();
            const collection = db.collection('cart');
            return await collection.find({userId: new ObjectId(userId)}).toArray();
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async  cartDelete(cartId, userId){
        try{
            const db = getDB();
            const collection = db.collection('cart');
            const result = await collection.deleteOne({
                _id: new ObjectId(cartId),
                userId: new ObjectId(userId)
            })
            console.log("delete result",result)
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async getNextId(db){
       const resultDocument = await db.collection('counters').findOneAndUpdate(
            {_id: "cartItemId",},
            {$inc:{value:1}},
            {returnDocument: 'after'}
            );
            // console.log("document",resultDocument.value)
        return resultDocument.value;
    }

}