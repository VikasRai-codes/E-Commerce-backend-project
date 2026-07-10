import ProductModel from "./product.model.js"
import ProductRepository from "./product.repository.js"

export default class productController{

    constructor(){
        this.productRepository = new ProductRepository();
    }

    async getAllProducts(req, res){

        let products = await this.productRepository.getAll()
        res.status(200).send(products)
    }

    async addProduct(req, res){
        const {name , desc, price, category, sizes} = req.body;
        const imgUrl = req.file.filename;
        const newProduct = new ProductModel(name , desc, price, imgUrl, category, sizes);
        await this.productRepository.addProduct(newProduct);
        // const result = ProductModel.add(name , desc, price, imgUrl, category, sizes)
        res.status(201).send(newProduct)
    }

    async getOneProduct(req, res){
        const id = req.params.id;
        try{
            const product = await this.productRepository.getOne(id)
            if(!product){
                return res.status(404).send("Product Not Found");
            }else{
                return res.status(200).send(product)
            }  
        }catch(error){
           return res.status(404).send(error.message);
        }    
    }

    async filterProduct(req, res){
        try{
            const minPrice = req.query.minPrice;
            const maxPrice = req.query.maxPrice;
            const category = req.query.category;
            const result = await this.productRepository.filter(minPrice, maxPrice, category);
            return res.status(200).send(result);
        }catch(error){
            return res.status(200).send(error.message);
         } 
    }

    async rate(req, res){
        const userId = req.userId;
        const productId = req.body.productId;
        const rating = req.body.rating;
        await this.productRepository.rateProduct(userId, productId, rating)
    // ProductModel.rateProduct(userId, productId, rating);
    //    try{
    //     ProductModel.rateProduct(userId, productId, rating);
    //    }catch(error){
    //     return res.status(400).send(error.message);
    //    }
        
       return res.status(200).send("rating has been added");
    }
}