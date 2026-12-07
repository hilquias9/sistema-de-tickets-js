const form=document.getElementById("form")
form.addEventListener("submit",function(event){
    event.preventDefault()
    const email=document.getElementById("email").value
    const password=document.getElementById("password").value
    if(email==="usuario@usuario.com"&&password==="usuario"){
        window.location.href="static/templates/user/home.html"
    }
    else if(email==="tecnico@tecnico.com"&&password==="tecnico"){
        window.location.href="static/templates/tec/home-tec.html"
    }
    else{
        alert("Usuário ou senha incorretos")
    }
})