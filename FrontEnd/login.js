const form = document.getElementById("form-login")
const emailInput = document.getElementById("email")
const senhaInput = document.getElementById("senha")

form.addEventListener("submit", (event) => {
    event.preventDefault()

    const usuarioSalvo = JSON.parse(localStorage.getItem("usuario"))
    
    if (!usuarioSalvo) {
    alert("Nenhum usuário cadastrado no sistema!");
    return;
}

    if(emailInput.value !== usuarioSalvo.email){
        alert("Email não encontrado!")
        return
    }else if(senhaInput.value !== usuarioSalvo.senha){
              alert("Senha incorreta!")
        return
    }
    alert("Logado Com Sucesso")
    window.location.href = "home.html"
    
})