import fs from 'fs';
import winston from 'winston';

let fsPromise = fs.promises;

const logger = winston.createLogger({
    level:"info",
    format: winston.format.json(),
    defaultMeta: { service: 'user-service' },
    transports: [
        new winston.transports.File({
            filename: 'logs.txt'
        })
    ]
});

// async function log(logData){
//     try{
//         logData = `\n${ new Date().toString()}, logData: ${logData}`;
//         await fsPromise.appendFile('log.txt', logData);
//     }catch(err){
//         console.log(err);
//     }
// };

const loggerMiddleware = async (req, res, next)=>{
    if(!req.url.includes('signin')){
        const logData = `${ new Date().toString()}\n req URL: ${req.url}\n - reqBody: ${JSON.stringify(req.body)}`;
        // await log(logData);
        logger.info(logData);
        next();
    }else {
        res.status(400).send("error")
    }
}

export default loggerMiddleware;
