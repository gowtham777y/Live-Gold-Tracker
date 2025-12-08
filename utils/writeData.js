import fs from 'node:fs/promises';
import { sendResponse } from './sendResponse.js';

export function writeData(res,filePath,data){
    try{
        const writtenData = `${data.timeStamp}, £${data.price}, ${data.quantity} oz.`
        fs.appendFile(filePath,'\n'+writtenData);
        sendResponse(res,'text/plain','Successfully written',200)
    } catch(err){
        console.log('Error writing data to output file: ',err)
    }
}