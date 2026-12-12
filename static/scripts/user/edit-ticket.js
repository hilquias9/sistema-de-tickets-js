const parameters=new URLSearchParams(window.location.search)
const ticketId=parameters.get("id")
const initialTicket={}
async function getTicketInfo(id) {
    const tickets= await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const ticketsInfo=await tickets.json()
    for (const ticket of await ticketsInfo){
        if (ticket["id"]===id&&ticket["type"]=="new_ticket"){
            console.log("TICKET ENCONTRADO: ",ticket)
            return ticket
        }
    }
}
const ticketData=getTicketInfo(ticketId)
ticketData.then(ticket=>{
    const title=document.getElementById("title")
    const description=document.getElementById("description")
    title.value=ticket.title
    description.value=ticket.description
    initialTicket.title=ticket.title
    initialTicket.description=ticket.description
})
const form =document.getElementById("ticket-edition")
form.addEventListener("submit",async function (event) {
    event.preventDefault()
    const action=event.submitter.name
    console.log(action)
    if (action==="edit"){
        const title=document.getElementById("title")
        const description=document.getElementById("description")
        const ticketData={title:title.value,description:description.value}
        if(ticketData.title==initialTicket.title && ticketData.description==initialTicket.description){
            return alert("Não houve modificação!")
        }
        else{
            const absolutely=confirm("Tem certeza que deseja editar o tíquete? ")
            if (absolutely){

                async function EditedTicket(ticketData){
                    const connection= await fetch(`https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets/${ticketId}`,{
                        method:"PUT",
                        headers:{"Content-Type":"Application/json"},
                        body:JSON.stringify(ticketData)
                    })
                    if (connection.status==200){
                        alert("Tíquete alterado com sucesso!")
                        window.location.href="../../templates/user/my-tickets.html"
                    }
                    else{
                        alert("Ocorreu um erro ao alterar o tíquete!")
                    }
                }
                await EditedTicket(ticketData)
            }
        }
    }
    else if(action==="delete"){
         const absolutely=confirm("Tem certeza que deseja deletar o tíquete? ")
            if (absolutely){

                const deleteTicket=await fetch (`https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets/${ticketId}`,{
                    method:"DELETE"
                })
                if (deleteTicket.status==200){
                    alert("Tíquete deletado com sucesso!")
                    window.location.href="../../templates/user/my-tickets.html"
                }
                else{
                    alert("Ocorreu um erro ao deletar o tíquete!")
                }
            }
    }
})