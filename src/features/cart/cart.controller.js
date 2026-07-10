import { ObjectId } from "mongodb";
import cartModel from "./cart.model.js";
import CartRepository from "./cart.repository.js";

export default class cartController{

    constructor(){
        this.cartRepository = new CartRepository();
    }

    async addToCart(req, res){
        const userId = req.userId;
        const productId = req.query.productId;
        const qty = req.query.qty;
        // const result = cartModel.add(userId, productId, qty);
        const result = await this.cartRepository.add(userId, productId, qty);
        if(!result){
            return res.status(400).send("Error")
        }else{
            return res. status(201).send("Cart Item Updated")
        }
    }

    async get(req, res){
        const userId = req.userId;
        // const result = cartModel.getUserCart(userId);
        const allCartItem = await this.cartRepository.getUserCart(userId);
        if(!allCartItem){
            return res.status(400).send("cart Item Not Found");
        }else{
            return res.status(200).send(allCartItem)
        }
    }

    async delete(req, res){
        const userId = req.userId;
        const cartId = req.params.id;
        console.log(cartId)
        // const result = cartModel.cartDelete(cartId, userId);
        const result = await this.cartRepository.cartDelete(cartId, userId);
        if(result){
            return res.status(404).send(result)
        }else{
            return res.status(200).send("Item deleted")
        }
    }

}