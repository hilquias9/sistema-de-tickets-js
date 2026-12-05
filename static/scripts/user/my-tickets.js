async function getData() {
    const data= await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const dataString=await data.json()
    console.log("Dados encontrados: ",dataString)
    return dataString
}

const data= getData()
data.then(dataInfo=>{
    const frame=document.querySelector(".frame")
    for (const ticket of dataInfo){
        if (ticket["type"]=="new_ticket"){
            console.log(ticket)
            frame.innerHTML+=`
            <div class="ticket">
                <h1 class=title> <a href="/static/templates/user/ticket.html?id=${ticket.id}">${ticket.title}</a> 
                    <a href="/static/templates/user/edit-ticket.html?id=${ticket.id}" title="Editar"><p>✏️Editar</p></a></h1>
                <h1 class=description> <a href="/static/templates/user/ticket.html?id=${ticket.id}">${ticket.description}</a></h1>
            </div>
            `
        }
    } 
})
