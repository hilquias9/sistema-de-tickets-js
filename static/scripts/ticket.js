const parameters=new URLSearchParams(window.location.search)
const ticketId=parameters.get("id")
async function getTicketInfo(id) {
    const response= await fetch(`https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets/${id}`)
    const data=await response.json()
    return data
}
async function getAnswer() {
    const response=await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const data=await response.json()
    const frame=document.querySelector(".frame")
    for(const info in data){
        if(info["type"]==="new_ticket"&&info["ticket_id"]===ticketId){
            frame.innerHTML+=`
            <div class="question">
                <h1 class="title">${info["title"]}</h1>
                <h1 class="description">${info["description"]}</h1>
            </div>
            `
        }
        if(info["type"]==="answer"&&info["ticket_id"]===ticketId){
            frame.innerHTML+=`
            <div class="answer">
                <h1> ${info["username"]}: ${info["text"]}</h1>
            </div>
            `
        }
    }
}