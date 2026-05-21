// 1. Pegamos os ELEMENTOS do HTML quando a página carrega
const form = document.getElementById("form-cadastro");
const senhaInput = document.getElementById("senha");
const senhaCfInput = document.getElementById("confirmar-senha");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if(senhaInput.value !== senhaCfInput.value){
        alert("Troque a Senha")
        return
    }
    console.log("Senha Correta")

    const usuario = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        data: document.getElementById("data_nasc").value,
        senha: document.getElementById("senha").value
    }
    console.log(usuario)
    localStorage.setItem("usuario",JSON.stringify(usuario))

});