import express from 'express';
import cartController from './cart.controller.js';

const cart = new cartController();

const cartRouter = express.Router();

cartRouter.post('/', (req, res, next)=>{
    cart.addToCart(req, res, next);
});
cartRouter.get('/', (req, res, next)=>{
    cart.get(req, res, next);
});
cartRouter.delete('/:id', (req, res, next)=>{
    cart.delete(req, res, next);
});

export default cartRouter;