function makeSiteOnline() {
    document.getElementById('connection-status').innerText = 'Live Price 🟢'
}

let isLive = false
const buyForm = document.getElementById('buy-form');
const dialog = document.querySelector('.outputs');
const dialogCloseButton = dialog.querySelector('button');
const investmentSummary = document.getElementById('investment-summary');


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

buyForm.addEventListener('submit',async(event) => {
    event.preventDefault();
    console.log(document.getElementById('price-display').innerText)
    const goldPrice = Number(document.getElementById('price-display').innerText);
    let date = new Date()
    const formData = new FormData(buyForm)
    const quantity = (formData.get('investment-amount')/goldPrice).toFixed(3);
    const postData = {
        price: goldPrice,
        quantity : quantity,
        timeStamp : date.toLocaleString()
    }
    try {
        const response = await fetch('/api',{
            method: 'POST',
            headers: {
                "Content-type" : "application/json"
            },
            body: JSON.stringify(postData)
        })
        if (response.ok){
            investmentSummary.innerText = `You just bought ${quantity} ounces (ozt) for £${goldPrice}. \n You will receive documentation shortly.`
            dialog.showModal()
        } else {
            console.log('Error buying gold, Please try again')
        }
    }catch(err){
        console.log("Error posting data to DB: ",err)
    }
})

function closeDialog(){
    dialog.close()
    buyForm.reset();
}

dialogCloseButton.addEventListener('click',closeDialog);