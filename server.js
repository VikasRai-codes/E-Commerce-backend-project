// 1. import express
import express from 'express';
import swagger from 'swagger-ui-express';
import bodyParser from 'body-parser'
import productRouter from './src/features/products/routes.product.js';
import userRouter from './src/features/users/routes.user.js'
import cartRouter from './src/features/cart/cart.routes.js'
import jwtAuth from './src/middleware/jwtAuth.middleware.js';
import apiDocs from './swagger.json' assert{ type:'json'};
import loggerMiddleware from './src/middleware/logger.middleware.js';
import { ApplicationError } from './src/errorHandling/applicationErrorHandling.js';
import {connectToMongodb} from './src/mongodb/mongodb.connection.js';
import orderRouter from './src/features/order/routes.order.js';
import { connectUsingMongoose } from './src/mongodb/mongooseCofig.js';

// import basicAuth from './src/middleware/basicAuth.midddleware.js';

// 2. create server
const server = express();
server.use('/api-docs', swagger.serve, swagger.setup(apiDocs));

server.use(bodyParser.json());
// server.use(loggerMiddleware)
// 3. request releted to product , redirect to the products router
server.use('/api/products', loggerMiddleware, jwtAuth, productRouter)
server.use('/api/users', userRouter)
server.use('/api/carts', jwtAuth, cartRouter)
server.use('/api/orders', jwtAuth, orderRouter)

//4.Error handling middleware
server.use((err, req, res, next)=>{
    console.log(err);
    if(err instanceof ApplicationError){
        res.status(err.code).send(err.message)
    }
    res.status(500).send('Somthing went wrong pls try again');
})

// server.get('/', (req, res)=>{
//     res.send("Welcome to the REST APIs")
// })

server.listen(3200, ()=>{
    console.log("Server is running on port",3200);
    // connectToMongodb();
    connectUsingMongoose();
})