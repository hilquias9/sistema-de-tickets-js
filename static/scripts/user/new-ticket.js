
const formTicket= document.getElementById("ticket-creation")
formTicket.addEventListener("submit",async function (event) {
    event.preventDefault()
    async function sendTicket(title,description) {
        const date=new Date()
        const dateBrazil=date.toLocaleString("pt-BR")
        const data={title:title,description:description,type:"new_ticket",username:"João",date:dateBrazil,role:"user"}
        const response = await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(data)
        })
        if(response.status==201){
            const tickets=await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
            const ticketsData=await tickets.json()
            for (const ticket of await ticketsData){
                if (data["title"]===ticket["title"]&&data["date"]===ticket["date"]){
                    
                    data["ticket_id"]=ticket["id"]
                    const newResponse=await fetch(`https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets/${data["ticket_id"]}`,{
                        method:"PUT",
                        headers:{"Content-Type":"application/json"},
                        body:JSON.stringify(data)
                    })
                    if(newResponse.status==200){
                        alert("Tíquete enviado com sucesso!")
                        break
                    }
                    else{
                        alert("Ocorreu um erro ao enviar o tíquete!")
                        console.log(newResponse.status)
                        break
                }
        }
            }   
            window.location.href="/static/templates/user/my-tickets.html"
        }
        else{
            alert("Ocorreu um erro ao enviar o tíquete!")
            console.log(response.status)
        }
    }
    const title=document.getElementById("title")
    const description=document.getElementById("description")
    sendTicket(title.value,description.value)
    title.value=""
    description.value=""
})

