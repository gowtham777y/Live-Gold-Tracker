export function sendResponse(response,content,payload,statusCode){
    response.statusCode = statusCode
    response.setHeader('Content-Type',content)
    response.end(payload)
}