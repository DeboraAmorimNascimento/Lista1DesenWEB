var acharnum = 0;

function refresh(){
    //gera número aleatorio
    acharnum = parseInt(Math.random() * 20);
    console.log(acharnum)
}

function verificarnum(){
    //verificar funçao
    let elemento = document.getElementById('bet').value;

    if(elemento > 0 && elemento <= 20){
        alert('numero valido');
    } else {
        alert('numero invalido');
    }

    
    if(elemento > acharnum){
         alert('o numero para ser encotrado é MENOR');
     } else if (elemento < acharnum){
        alert('o numero para ser encotrado é MAIOR');
    } else{
        alert('PARABÉNS VOCE ACERTOU');
   }
}

refresh();