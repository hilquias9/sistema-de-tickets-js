const parameters = new URLSearchParams(window.location.search)
const username = parameters.get("username")


const frame = document.querySelector(".frame")
async function getNotifications() {
    const data = await fetch("https://6abae78c5b549d818d62b557.mockapi.io/api/v1/tickets")
    const dataString = await data.json()
    const notifications = []
    for (const datajson of await dataString) {
        if (datajson["type"] === "notification") {
            notifications.push({ "username": datajson["username"], "date": datajson["date"], "title": datajson["title"], "ticket_id": datajson["ticket_id"], "notification_id": datajson["id"], "tag": datajson["tag"] })
        }
    }
    return notifications
}

const execute = getNotifications()
execute.then(data => {
    let counter = 0
    for (let i = data.length - 1; i >= 0; i--) {
        if (data[i]["tag"] === "unread") {
            console.log(data[i]["title"])
            frame.innerHTML += `
            <div class="unread-notification">
            <a href="../../templates/user/ticket.html?id=${data[i]["ticket_id"]}&notification=${data[i]["notification_id"]}">
                <p>${data[i]["date"]}</p>
                <p>${data[i]["username"]} escreveu uma resposta referente ao tíquete ${data[i]["title"].toUpperCase()}</p>
            </a>
            </div>
            `
            counter += 1
        }
        else if (data[i]["tag"] === "read") {
            frame.innerHTML += `
            <div class="read-notification">
            <a href="../../templates/user/ticket.html?id=${data[i]["ticket_id"]}&notification=${data[i]["notification_id"]}">
                <p>${data[i]["date"]}</p>
                <p>${data[i]["username"]} escreveu uma resposta referente ao tíquete ${data[i]["title"].toUpperCase()}</p>
            </a>
            </div>
            `
            counter += 1
        }
    }
    if (counter == 0) {
        frame.innerHTML += `
            <div class="notification-not-found">
                <h1> Nenhuma notificação foi encontrada!</h1> 
            </div>
            `
    }
})
