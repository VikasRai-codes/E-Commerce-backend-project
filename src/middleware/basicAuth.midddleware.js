import userModel from "../features/users/user.model.js";

const basicAuth = (req, res, next)=>{
    // 1. check if authorization header is empty
    const authHeader = req.headers['authorization'] 
    if(!authHeader){
        return res.status(401).send("No Authorization Details Found")

    }

    // 2. extact credatials.
    console.log(authHeader);
    const base64Credetials = authHeader.replace('Basic','');
    console.log(base64Credetials);

    // 3. decode credentials.
    const decodeCreds = Buffer.from(base64Credetials, 'base64').toString('utf-8');
    console.log(decodeCreds);
    const creds = decodeCreds.split(':');

    const user = userModel.userlist().find((user)=> user.email ==creds[0] && user.password == creds[1]);
    if(user){
        next();
    }else{
        return res.status(401).send("Incorrect Credentials")
    }
}

export default basicAuth;