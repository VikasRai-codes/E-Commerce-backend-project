import express from 'express';
import productController from './product.controller.js';
import { uploadFile } from '../../middleware/fileupload.middleware.js';

const pController = new productController()

const productRouter = express.Router();

productRouter.get('/rating', (req, res)=>{
    pController.rate(req, res)
})

productRouter.get('/filter', (req, res)=>{
    pController.filterProduct(req, res)
})

productRouter.get('/', (req, res)=>{
    pController.getAllProducts(req, res)
});

productRouter.post('/', uploadFile.single('imgUrl'), (req, res)=>{
    pController.addProduct(req, res)
});

productRouter.get('/:id', (req, res)=>{
    pController.getOneProduct(req, res)
});


export default productRouter;