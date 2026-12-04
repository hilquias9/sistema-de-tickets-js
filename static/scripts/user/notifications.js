const parameters=new URLSearchParams(window.location.search)
const username=parameters.get("username")


const frame=document.querySelector(".frame")
async function getNotifications() {
    const data= await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const dataString=await data.json()
    const notifications=[]
    for(const datajson of await dataString){
        if (datajson["type"]==="notification"){
            notifications.push({"username":datajson["username"],"date":datajson["date"],"title":datajson["title"],"ticket_id":datajson["ticket_id"],"notification_id":datajson["id"]})
        }
    }
    return notifications
}

const execute= getNotifications()
execute.then(data=>{
    for (let i=0;i!=data.length;i++){
        frame.innerHTML+=`
        <div class="unread-notification">
        <a href="/static/templates/user/ticket.html?id=${data[i]["ticket_id"]}">
            <p>${data[i]["date"]}</p>
            <p>${data[i]["username"]} escreveu uma resposta referente ao tíquete ${data[i]["title"].toUpperCase()}</p>
        </a>
        </div>
        `
    }
})
