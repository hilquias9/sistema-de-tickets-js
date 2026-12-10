async function getData() {
    const data= await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const dataString=await data.json()
    console.log("Dados encontrados: ",dataString)
    return dataString
}

const data= getData()
data.then(dataInfo=>{
    let counter=0
    const frame=document.querySelector(".frame")
    for (const ticket of dataInfo){
        if (ticket["type"]=="new_ticket"){
            console.log(ticket)
            counter+=1
            frame.innerHTML+=`
            <a href="../../templates/tec/see-ticket-tec.html?id=${ticket.id}">
                <div class="ticket">
                    <h1 class=title> ${ticket.title}</h1>
                    <h1 class=description> ${ticket.description}</h1>
                </div>
            </a>
            `
        }
    } 
    if(counter==0){
                    frame.innerHTML += `
            <div class="ticket-not-found">
                <h1> Nenhum tíquete foi encontrado!</h1> 
            </div>
            `
    }
})
