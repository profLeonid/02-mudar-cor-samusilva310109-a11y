"user strict"

const btnTrocaCor = document.getElementById("btn-trocaCor")
const verde = document.getElementById("btn-verde")
const vermelho = document.getElementById("btn-vermelho")

function trocaCor(){
    const corUsuario = document.getElementById("corDoUsuario").value
    // value é o valor no caso é o testo
    if (corUsuario == "rosa"){
        document.documentElement.style.setProperty("--cor","pink")
    }else if(corUsuario == "amarelo"){
        document.documentElement.style.setProperty("--cor","yellow")
    }else if(corUsuario == "verde"){
        document.documentElement.style.setProperty("--cor","green")}
        else if(corUsuario == "vermelho"){
            document.documentElement.style.setProperty("--cor", "red")
        }
    else{
        document.documentElement.style.setProperty("--cor",corUsuario)
    }
    
}



function trocarVerde (){
    document.documentElement.style.setProperty("--cor", "lightgreen")
}

function trocarVermelho (){
    document.documentElement.style.setProperty("--cor", "rgb(240, 142, 142)")
}

vermelho.addEventListener("click", trocarVermelho)
verde.addEventListener("click", trocarVerde)
btnTrocaCor.addEventListener("click", trocaCor)