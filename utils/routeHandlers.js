import { getGoldPrice } from "./goldPrice.js";
import { parseJSONBody } from "./parseJSONBody.js";
import { sendResponse } from "./sendResponse.js";
import { writeData } from "./writeData.js";
import path from 'node:path';

export function handleGET(req,res){
    const livePrice =  {
        price: getGoldPrice().toFixed(3)
    }
    sendResponse(res,'application/json',JSON.stringify(livePrice),200);
}

export async function handlePOST(req,res,__dirname) {
    try {
        const data = await parseJSONBody(req)
        const filePath = path.join(__dirname,'data','output.txt')
        writeData(res,filePath,data)
    } catch(err) {
        console.log('Error posting Data: ',err)
    }
}