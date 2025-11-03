"use strict";

console.log("conectado");

function stringTemplate(){
const nome = "Costa";
const disciplina = "bem-vindo a DBW!"

console.log(`Olá ${nome},${disciplina}`);
}

function comparações(){
    const igualValor=2=="2";
    console.log(`2=="2"=${igualValor}`);
    const igualValorTipo=2===2;
    console.log(`2===2=${igualValorTipo}`);
    const DiferenteValor=2!=2;
    console.log(`2!=2=${DiferenteValor}`);
    const DiferenteValorTipo="2" !==2;
    console.log(`2!==2=${DiferenteValorTipo}`);
    const maior = "2" > 2;
    console.log(`"2">2=${maior}`);
}

function horas(){
    const date = newDate();
    const h = date.getHours();
    const m = date.getMinutes();
    if (h > 7 && h<12){
        console.log(`Bom dia!São ${h}`);
    } 
    else if (h>=12 && h<=19){
        console.log(`Boa tarde!São ${h},${m}`);
    }
    else{
        console.log('Boa noite!');
    }
}

function arrayManip(){
    const c ="DBW é uma disciplina fixe";
    const arr = c.split("");

    console.log("---for loop---");

    for (let i =0; i<arr.length;i++){
        console.log(`posição ${i}=> ${arr[i]}`);
    }

    console.log("--- for each loop ---");
        arr.forEach((palavra) => {
            console.log(palavra.replaceAll("i","w").toUpperCase())
        });

}
const numeros=[1,2,3];

function somaSimples(x,y,z){
    return x+y+z;
}

function somaArrays(){
    console.log(somaSimples(...numeros));
}

var formulaUm=[
    {
        piloto: "Schumacher",
        equipa: "Ferrari",
        reformado:true,
    },
    {
        piloto:"Verstappen",
        equipa:"Red Bull",
        reformado:false,
    },
    {
        piloto:"Alonso",
        equipa:"Aston Martin",
        reformado:false,
    },
];

function pilotoFormulaUm(){
    for(var i=0;i<formulaUm.length;i++){
        if (formulaUm[i].reformado){
            console.log(formulaUm[i].piloto+" está reformado");
        }
        else{
            console.log(formulaUm[i].piloto+" ainda está na "+formulaUm[i].equipa+"!");
        }   
    }
}

function letraMusica(arra){
    
    let conc="";
    
    arra.forEach((frases) => {
        conc+=frases;
    });
    console.log(conc);
}

function stringConcat(callback,...cancao){
    callback(cancao);
}

stringConcat(letraMusica,"Avicii","-","Hey","","brother!");