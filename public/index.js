function makeSiteOnline() {
    document.getElementById('connection-status').innerText = 'Live Price 🟢'
}

async function getConnectionStatus(){
    try{
        const response = await fetch('/api/status');
        if (!response.ok){
            console.log(`HTTP Error , status ${response.status}`)
            return;
        }
        makeSiteOnline()
    } catch(err){
        console.log('Error connecting to server: ',err)
    }
}

document.addEventListener('DOMContentLoaded', (event) => {
    getConnectionStatus();
});