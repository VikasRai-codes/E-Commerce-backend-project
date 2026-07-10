export default class cartModel{
    constructor(id, userId, productId, qty){
        this.id = id;
        this.userId = userId;
        this.productId = productId;
        this.qty = qty;
    }

    // static add(userId, productId, qty){
    //     const item = cart.find((i)=> i.userId == userId && i.productId == productId)
    //     if(item){
    //         const indexItem = cart.findIndex((i)=> i.userId == userId && i.productId == productId)
    //         console.log("item List", item)
    //         console.log("index no.",indexItem);
    //         cart[indexItem] = {
    //             id: item.id,
    //             userId: userId,
    //             productId: productId,
    //             qty: qty,
    //         }
    //         return cart[indexItem];
    //     }else{

    //         const cartItem = new cartModel(
    //             cart.length+1, 
    //             userId, 
    //             productId, 
    //             qty
    //         )  
    
    //         cart.push(cartItem);
    //         return cartItem;
    //     }
    // }

    // static getUserCart(userId){
    //     let cartItem = cart.filter((i)=> i.userId == userId);
    //     // console.log(cartItem)
    //     return cartItem;
    // }

    // static cartDelete(cartId, userId){
    //     const index = cart.findIndex((i)=> i.id == cartId && i.userId == userId)
    //     if(index < 0){
    //         return "Item not found";
    //     }else{
    //         cart.splice(index, 1);
    //     }
    // }
}

let cart = [
    new cartModel(1, 1, 2, 1),
    new cartModel(2, 2, 1, 1),
]