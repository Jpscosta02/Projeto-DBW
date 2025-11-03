"use strict";

const listaMensagens=document.getElementsByClassName("mensagens");

const botaoSubmeter = document.getElementById("submeter");

botaoSubmeter.addEventListener("click",function(event){
    event.preventDefault();
    console.log("clicked");

    if(verificaInputs()){
        addComentario();
        limpaCampos();
    }

});

function verificaInputs(){
    const verifica = [];

    for(const element of listaMensagens){
        if(element.value == ""){
            changeColor(element,"LightCoral");
            verifica.push(false);
        }
        else{
            changeColor(element,"White");
            verifica.push(true);
        }
    }
    verifica.every(check);
}

function check(ele){
    return ele === true;
}

function changeColor(element,color){
    element.style.backgroundColor=color;
}

function addComentario(){
    const html = `<div class="meuEstilo">
    <p> ${new Date()} </p>
    <p><b>${listaMensagens[0].value}</b></p>
    <p> ${listaMensagens[2].value} </p>
    </div>`;

    botaoSubmeter.insertAdjacentHTML("afterend",html);
}

function limpaCampos(){
    for( const element of listaMensagens){
        element.value= "";
    }
}