import { ApplicationError } from "../../errorHandling/applicationErrorHandling.js";
import userModel from "../users/user.model.js";
export default class ProductModel{
    constructor(name, desc, price, imgUrl, category, sizes, id){
        this.name = name;
        this.desc = desc;
        this.price = price;
        this.imgUrl = imgUrl;
        this.category = category;
        this.sizes = sizes;
        this._id = id
    }

    static getAll(){
        return products;
    }

    // static add(name, desc, price, imgUrl, category, sizes){
    //   const newProduct = new ProductModel(
    //     products.length+1, name, desc, price, imgUrl, category, sizes.split(','));
    //     products.push(newProduct);
    //     return newProduct;
    // }

    // static get(id){
    //   const product = products.find((i)=> i.id == id);
    //   if(!product){
    //     throw new Error("Product not found");
    //   }
    //   return product;
    // }

    // static filter(minPrice, maxPrice, category){
    //   const result = products.filter((p)=> {
    //    return (
    //           (!minPrice || p.rate >= minPrice) && 
    //           (!maxPrice || p.rate <= maxPrice) && 
    //           (!category || p.category == category)
    //           );
    //   }); 
    //   return result;
    // }

    static rateProduct(userId, productId, rating){
      const product = this.getAll().find((p)=> p.id == productId);
      if(!product){
        throw new ApplicationError("product Not Found", 404);
      }
      
      const user = userModel.userlist().find((u)=> u.id == userId);
      if(!user){
        throw new ApplicationError( "User Not Found", 400);
      }

      if(rating <=0 || rating > 5){
        throw new ApplicationError("rating between 1 to 5", 400)
      }

      if(!product.rating){
        product.ratings = [];
        product.ratings.push({
          userId:userId,
          rating: rating,
        })
      }else{
        const userRatingIndex = product.ratings.findIndex(
          (r)=> r.userId == userId
        );
        
        if(userRatingIndex){
          product.ratings[userRatingIndex] = {
            userId: userId,
            rating: rating,
          }
        }else{
          product.ratings.push({
            userId:userId,
            rating: rating,
          })
        }
      }
    }
}

var products = [
    new ProductModel(
      1,
      'Product 1',
      'Description for Product 1',
      19.99,
      'https://m.media-amazon.com/images/I/51-nXsSRfZL._SX328_BO1,204,203,200_.jpg',
      'Cateogory1'
    ),
    new ProductModel(
      2,
      'Product 2',
      'Description for Product 2',
      29.99,
      'https://m.media-amazon.com/images/I/51xwGSNX-EL._SX356_BO1,204,203,200_.jpg',
      'Cateogory2',
      ['M', 'XL']
    ),
    new ProductModel(
      3,
      'Product 3',
      'Description for Product 3',
      39.99,
      'https://m.media-amazon.com/images/I/31PBdo581fL._SX317_BO1,204,203,200_.jpg',
      'Cateogory3',
      ['M', 'XL','S']
    )];