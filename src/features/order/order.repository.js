import { ObjectId } from "mongodb";
import { getDB, getClient } from "../../mongodb/mongodb.connection.js";
import OrderModel from "./order.model.js";
import { ApplicationError } from "../../errorHandling/applicationErrorHandling.js";

export default class OrderRepository{

    async placeOrder(userId){
        const client = getClient();
        const session = client.startSession();
        try{
        session.startTransaction();
        const db = getDB();
        const collection = db.collection("order");

        //1. get cartItems and calculate the total amount.
        const items = await this.getTotalAmount(userId, session);
        const grandTotal = items.reduce((acc,item)=> acc + item.totalAmount, 0);
        // console.log(grandTotal)

        //2. Create an order record.
        const newOrder = new OrderModel(new ObjectId(userId), grandTotal, new Date());
        await collection.insertOne(newOrder, {session});

        //3. reduce the stock.
        for(let item of items){
            // console.log("reduce stock", item.qty)
            await db.collection("products").updateOne(
                { _id: new ObjectId(item.productId)},
                {$inc:{stock: -item.qty}},
                {session}
            )
        }
        // throw new Error("something wrong in database"); 
        //4. clear the cart items.
        await db.collection("cart").deleteMany(
            {
                userId: new ObjectId(userId)
            },
            {session}
        )
        await session.commitTransaction();
        session.endSession();
        } catch (err) { 
            await session.abortTransaction();
            session.endSession();
            console.log(err); 
            throw new ApplicationError("Something went wrong with database", 500); 
        } 
    }

    async getTotalAmount(userId, session){
        const db = getDB();
        const collection = db.collection("cart");

        const items = await collection.aggregate([
            //1. Get cart items fot the user.
            {
                $match:{userId: new ObjectId(userId)}
            },
            //2. Get the products form procucts collection.
            {
                $lookup:{
                    from:"products",
                    localField:"productId",
                    foreignField:"_id",
                    as:"productInfo"
                }
            },
            //3. unwind the productinfo.
            {
                $unwind:"$productInfo"
            },
            //4. calculate total amounts for each cart item.
            {
                $addFields:{
                    "totalAmount":{
                        $multiply:[{$toInt:"$productInfo.price"}, "$qty"]
                    }
                }
            }

        ],{session}).toArray();
        return items;
    }

}