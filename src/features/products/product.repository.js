import { ObjectId } from "mongodb";
import { getDB } from "../../mongodb/mongodb.connection.js";
import { ApplicationError } from "../../errorHandling/applicationErrorHandling.js";

class ProductRepository{

    async addProduct(newProduct){
        try{
            // 1. Get the database
          const db = getDB();
          // 2. Get the collection
          const collection = db.collection("products");
          
          // 3. Insert the document.
          await collection.insertOne(newProduct);
          return newProduct;
          } catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
          }
    }

    async getAll(){
        try{
            const db = getDB();
            const collection = db.collection("products");
            const allProducts = await collection.find().toArray();
            return allProducts;
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async getOne(id){
        try{
            const db = getDB();
            const collection = db.collection("products");
            const result = await collection.findOne({_id: new ObjectId(id)});
            return result;
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }
    }

    async filter(minPrice, maxPrice, category){
        try{
            const db = getDB();
            const collection = db.collection("products");
            let filterExpression={};
            if(minPrice){
                filterExpression.price = {$gte: parseFloat(minPrice).toString()}
            }
            if(maxPrice){
                filterExpression.price = {...filterExpression.price, $lte: parseFloat(maxPrice).toString()}
            }
            if(category){
                filterExpression.category=category;
            }
            return await collection.find(filterExpression).toArray();   
        }catch(err){
            console.log(err);
            throw new ApplicationError("Something went wrong with database", 500);
        }

    }

    async rateProduct(userId, productId, rating){ 
        try{ 
            const db = getDB(); 
            const collection = db.collection("products"); 
            // Product ko find karo by ID 
            const product = await collection.findOne({_id: new ObjectId(productId)}); 
            // Existing user rating check karo 
            const userRating = product?.ratings?.find(r => r.userId.toString() === userId); 
            // Agar rating pehle se hai, toh update karo 
            if(userRating){ 
            const result = await collection.updateOne({ 
                _id: new ObjectId(productId), "ratings.userId": new ObjectId(userId) // Correct ObjectId use 
                }, 
                    { $set: { "ratings.$.rating": rating } // Update the rating 
                    }
            ); 
                console.log("Rating updated:", result); 
            }else{ 
            // Agar rating pehli baar ho rahi hai, toh push karo 
            await collection.updateOne( { _id: new ObjectId(productId) }, 
            { $push: { ratings: { userId: new ObjectId(userId), rating } } } // Push new rating 
            ); 
            console.log("New rating added"); 
            } 
        } catch (err) { 
        console.log(err); 
            throw new ApplicationError("Something went wrong with database", 500); 
        } 
    }



    // async rateProduct(userId, productId, rating){
    //     try{
    //         const db = getDB();
    //         const collection = db.collection("products");
    //         const product = await collection.findOne({_id: new ObjectId(productId)});
    //         const userRating = product?.ratings?.find(r=> r.userId == userId);
    //         if(userRating){
    //            const result = await collection.updateOne({
    //                 _id: new ObjectId(productId), "ratings.userId": new ObjectId(userId)
    //             },{
    //                 $set:{
    //                     "ratings.$.rating":rating
    //                 }
    //             })

    //         }else{
    //             await collection.updateOne({
    //                 _id:new ObjectId(productId)}, 
    //                 {$push:{ratings:{userId, rating}}
    //         })
    //         }
            
    //     }catch(err){
    //         console.log(err);
    //         throw new ApplicationError("Something went wrong with database", 500);
    //     }
    // }
}

export default ProductRepository