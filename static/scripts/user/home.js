async function getNotifications() {
    const data= await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const dataString=await data.json()
    const notifications=[]
    for(const datajson of await dataString){
        if (datajson["type"]==="notification"){
            notifications.push({"username":datajson["username"],"date":datajson["date"],"title":datajson["title"],"ticket_id":datajson["ticket_id"],"notification_id":datajson["id"],"tag":datajson["tag"]})
        }
    }
    return notifications
}

const execute= getNotifications()
execute.then(data=>{
    let counter=0
    let notificationNumber=document.getElementById("notifications-number")
    console.log(notificationNumber)
    for (let i=data.length-1;i>=0;i--){
        if(data[i]["tag"]==="unread"){
            counter+=1
        }
    }
    if(counter>0){
        notificationNumber.textContent=`${notificationNumber.textContent} (${counter})`
    }
})
