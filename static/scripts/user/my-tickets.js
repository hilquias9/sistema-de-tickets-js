async function getData() {
    const data = await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const dataString = await data.json()
    console.log("Dados encontrados: ", dataString)
    return dataString
}

const data = getData()
data.then(dataInfo => {
    let counter=0
    const selectFilter = document.getElementById("filter")
    const frame = document.querySelector(".filtered-tickets")
    for (let ticket = dataInfo.length - 1; ticket >= 0; ticket--) {
        console.log("entrei no for")
        if (dataInfo[ticket].type == "new_ticket") {
            counter+=1
            frame.innerHTML += `
                                <div class="ticket">
                <h1 class=title> <a href="../../templates/user/ticket.html?id=${dataInfo[ticket].id}">${dataInfo[ticket].title}</a> 
                    <a href="../../templates/user/edit-ticket.html?id=${dataInfo[ticket].id}" title="Editar"><p>✏️Editar</p></a></h1>
                <h1 class=description> <a href="../../templates/user/ticket.html?id=${dataInfo[ticket].id}">${dataInfo[ticket].description}</a></h1>
            </div>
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
    selectFilter.addEventListener("change", (event) => {
        const selectValue = event.target.value
        const filteredTickets = document.querySelector(".filtered-tickets")
        filteredTickets.innerHTML = ""
        if (selectValue === "newest") {
            for (let ticket = dataInfo.length - 1; ticket >= 0; ticket--) {
                console.log("entrei no for")
                if (dataInfo[ticket].type == "new_ticket") {
                    filteredTickets.innerHTML += `
                                <div class="ticket">
                <h1 class=title> <a href="../../templates/user/ticket.html?id=${dataInfo[ticket].id}">${dataInfo[ticket].title}</a> 
                    <a href="../../templates/user/edit-ticket.html?id=${dataInfo[ticket].id}" title="Editar"><p>✏️Editar</p></a></h1>
                <h1 class=description> <a href="../../templates/user/ticket.html?id=${dataInfo[ticket].id}">${dataInfo[ticket].description}</a></h1>
            </div>
            `
                }
            }
        }
        else if (selectValue === "answered") {
            let ticketsList = []
            for (let ticket = 0; ticket <= dataInfo.length - 1; ticket++) {
                if (dataInfo[ticket].type == "answer") {
                    for (const ticketAnswered of dataInfo) {
                        if (ticketAnswered["id"] === dataInfo[ticket].ticket_id && !ticketsList.includes(ticketAnswered["id"])) {
                            ticketsList.push(ticketAnswered["id"])
                            filteredTickets.innerHTML += `
                                    <div class="ticket">
                    <h1 class=title> <a href="../../templates/user/ticket.html?id=${ticketAnswered["id"]}">${ticketAnswered["title"]}</a> 
                        <a href="../../templates/user/edit-ticket.html?id=${ticketAnswered["id"]}" title="Editar"><p>✏️Editar</p></a></h1>
                    <h1 class=description> <a href="../../templates/user/ticket.html?id=${ticketAnswered["id"]}">${ticketAnswered["description"]}</a></h1>
                </div>
                `
                        }
                    }
                }
            }
            if(ticketsList.length==0){
            frame.innerHTML += `
            <div class="ticket-not-found">
                <h1> Nenhum tíquete foi encontrado!</h1> 
            </div>
            `
        }
        }
        else if (selectValue === "old") {
            const frame = document.querySelector(".filtered-tickets")
            let counter=0
            for (const ticket of dataInfo) {
                if (ticket["type"] == "new_ticket") {
                    console.log(ticket)
                    counter+=1
                    frame.innerHTML += `
            <div class="ticket">
                <h1 class=title> <a href="../../templates/user/ticket.html?id=${ticket.id}">${ticket.title}</a> 
                    <a href="../../templates/user/edit-ticket.html?id=${ticket.id}" title="Editar"><p>✏️Editar</p></a></h1>
                <h1 class=description> <a href="../../templates/user/ticket.html?id=${ticket.id}">${ticket.description}</a></h1>
            </div>
            `
                }
            }
            if (counter==0){
            frame.innerHTML += `
            <div class="ticket-not-found">
                <h1> Nenhum tíquete foi encontrado!</h1> 
            </div>
            `
        }
        }
        else {
            let counter=0
            const frame = document.querySelector(".filtered-tickets")
            const answeredTickets = []
            for (let ticket = 0; ticket <= dataInfo.length - 1; ticket++) {
                console.log("entrei no for")
                if (dataInfo[ticket].type == "answer") {
                    for (const ticketAnswered of dataInfo) {
                        if (ticketAnswered["id"] === dataInfo[ticket].ticket_id) {
                            answeredTickets.push(ticketAnswered["id"])
                        }
                    }

                }
            }
            for (const ticket of dataInfo) {
                if (!answeredTickets.includes(ticket["id"]) && ticket["type"] === "new_ticket") {
                    console.log(answeredTickets)
                    counter+=1
                    frame.innerHTML += `
            <div class="ticket">
                <h1 class=title> <a href="../../templates/user/ticket.html?id=${ticket.id}">${ticket.title}</a> 
                    <a href="../../templates/user/edit-ticket.html?id=${ticket.id}" title="Editar"><p>✏️Editar</p></a></h1>
                <h1 class=description> <a href="../../templates/user/ticket.html?id=${ticket.id}">${ticket.description}</a></h1>
            </div>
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
        }
    })
})
