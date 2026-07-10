import jwt from 'jsonwebtoken';

const jwtAuth = (req, res, next)=>{
    //1. Read the token
    const token = req.headers['authorization'];

    //2. check the token empty or not and return error
    if(!token){
        return res.status(401).send("Unauthorized")
    }

    //3.chek token is valid.
    try{
        const payload = jwt.verify(token,
            'CuTAYHs7lBMzlUZ3SIikF3GwdrUCHYpN',
            )
            req.userId = payload.usrId;
    }catch (err){
        //4. return error
        return res.status(401).send(err)
    }

    //5. call next middleware.
    next();
}

export default jwtAuth;