const parameters=new URLSearchParams(window.location.search)
const ticketId=parameters.get("id")
let ticketTitle=""
async function getTicketInfo(id) {
    const response= await fetch(`https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets/${id}`)
    const data=await response.json()
    return data
}
async function getAnswer() {
    const response=await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const data=await response.json()
    const frame=document.querySelector(".frame")
    const frameAnswers=document.querySelector(".frame-answers")
    for(const info of data){
        if(info["type"]==="new_ticket"&&info["ticket_id"]===ticketId){
            frame.innerHTML+=`
            <div class="question">
                <h1 class="title">${info["title"]}</h1>
                <h1 class="description">${info["description"]}</h1>
            </div>
            `
            ticketTitle=info["title"]
        }
        if(info["type"]==="answer"&&info["ticket_id"]===ticketId&&info["username"]==="Técnico"){
            frameAnswers.innerHTML+=`
            <div class="answer">
                <h1> ${info["username"]}: ${"\n",info["answer"]}</h1>
            </div>
            `
        }
        else if(info["type"]==="answer"&&info["ticket_id"]===ticketId&&info["username"]==="UsuarioTeste"){
            frameAnswers.innerHTML+=`
            <div class="user-answer">
                <h1> ${info["username"]}: ${"\n",info["answer"]}</h1>
            </div>
            `
        }
    }
    frameAnswers.innerHTML+=`
    <form id="my-form" method="post" action="https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets">
        <div class="my-answer">
            <textarea id="my-textarea" class="my-answer-text" placeholder="Responda aqui..." maxlength=1000 
            name="my-answer" type="text" required></textarea>
            <button type="submit">Enviar →</button>
        </div>
    </form>    
    `
}
const getAnswers=getAnswer()
getAnswers.then(myAnswer=>{
    const form=document.getElementById("my-form")
    form.addEventListener("submit", async function (event) {
    event.preventDefault()
    const textarea=document.getElementById("my-textarea")
    const text=textarea.value
    if (text.trim()===""){
        return alert("Envie uma mensagem válida!")
    }
    const date=new Date()
    const brazilDate=date.toLocaleString("pt-br")
    const data={"type": "answer","username": "Técnico","answer":text,"ticket_id":ticketId,"date":brazilDate,"role":"technician"}
    async function sendAnswer() {
        console.log(data)
        const response=await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(data)
        })
        if(response.status==201){
            const notification={"type":"notification","username":"Técnico","date":brazilDate,"role":"technician","title":ticketTitle,"ticket_id":ticketId,"tag":"unread"}
            const notiResponse=await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(notification)
        })
            alert("RESPOSTA ENVIADA COM SUCESSO!")
            window.location.reload()
        }
        else{
            alert("Ocorreu um erro ao enviar a resposta!")
            console.log(response.status)
        }
    }
    sendAnswer()
})
})
