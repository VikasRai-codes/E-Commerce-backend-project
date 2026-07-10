import { MongoClient } from 'mongodb'

const url = 'mongodb://localhost:27017/eComdb';
// const url = "mongodb://127.0.0.1:27017/eComdb";
let client;
export const connectToMongodb = async ()=>{
    await MongoClient.connect(url)
    .then(clientInstance=>{
        client = clientInstance;
        console.log("mongodb connected successfully");
        createCounter(client.db());
    })
    .catch(err=>{
         console.log(err);
    })
}

export const getClient = ()=>{
    return client;
}

export function getDB(){
    return client.db('eComdb');
}

const createCounter = async (db)=>{
    const couter = await db.collection("counters").findOne({_id: "cartItemId"})
    if(!couter){
        await db.collection("counters").insertOne({
            _id: "cartItemId",
            value: 0
        })
    }
}
