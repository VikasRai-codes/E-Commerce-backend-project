import express from 'express';
import userController from './user.controller.js';
import jwtAuth from '../../middleware/jwtAuth.middleware.js';

const userCtrl = new userController();

const userRoutes = express.Router();
userRoutes.post('/signup', (req, res)=>{
    userCtrl.signUp(req, res);
}); 

userRoutes.post('/signin', (req, res)=>{
    userCtrl.signIn(req, res)
});
userRoutes.post('/resetPassword', jwtAuth, (req, res, next)=>{
    userCtrl.resetPassword(req, res, next)
});


export default userRoutes;