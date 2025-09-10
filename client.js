async function sendMessage(){
    const res = await fetch("http://localhost:3000/api/test")
    const response = await res.text()
    console.log(response)
}

async function sendMultipleMessages(count = 10, delay = 100){
    for(let i = 0; i < count; i++){
        await sendMessage()
        await new Promise(resolve => setTimeout(resolve,delay))
    }
}

sendMultipleMessages(100)