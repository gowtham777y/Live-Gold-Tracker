function makeSiteOnline() {
    document.getElementById('connection-status').innerText = 'Live Price 🟢'
}

let isLive = false

function setGoldPrice(goldPrice){
    document.getElementById('price-display').innerText = goldPrice;
}

try {
    setInterval(async () => {
        const goldPrice = await fetch('/api')
        const data = await goldPrice.json();
        if (!isLive){
            isLive = true
            makeSiteOnline()
        }
        setGoldPrice(data.price)
    },3000)
} catch(err){
    console.log('Error fetching gold price: ',err)
}

document.addEventListener('DOMContentLoaded', (event) => {
    getConnectionStatus();
});