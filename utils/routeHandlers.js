import { getGoldPrice } from "./goldPrice.js";
import { sendResponse } from "./sendResponse.js";

export function handleGET(req,res){
    const livePrice =  {
        price: getGoldPrice().toFixed(3)
    }
    sendResponse(res,'application/json',JSON.stringify(livePrice),200);
}

export async function handlePOST(req,res) {
    console.log('POST request submitted')
}