import path from 'node:path'
import { serverContent } from './serverContent.js'
import { sendResponse } from './sendResponse.js'
import fs from 'node:fs/promises'

const fileCatche = new Map()

export async function serveStatic(req,res,__dirname){
    const publicPath = path.join(__dirname,'public')
    const filePath = path.join(
        publicPath,
        req.url === '/' ? 'index.html' : req.url
    )
    const ext = path.extname(filePath)
    const contentType = serverContent(ext)
    try{
        console.log(`Serving ${filePath}`)
        const stats = await fs.stat(filePath)
        const currentMtime = stats.mtimeMs

        if (fileCatche.has(filePath)){
            const catcheData = fileCatche.get(filePath)
            if (catcheData.lastModified === currentMtime){
                console.log(`Serving Catche Data for ${filePath}`)
                return sendResponse(res,contentType,catcheData.content,200)
            }
        }

        const content = await fs.readFile(filePath)
        fileCatche.set(filePath,{
            content: content,
            lastModified: currentMtime
        })
        sendResponse(res,contentType,content,200)
    } catch(err){
        if (err === 'ENOENT'){
            const content = await fs.readFile(path.join(publicPath,'404.html'))
            sendResponse(res,contentType,content,404)
        } else {
            console.log(`Error fetching the pages: ${err}`)
        }
    }
}