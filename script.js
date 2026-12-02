    let part1 = 0;
    let part2 = 0;
    let part3 = 0;
    let part4 = 0;

function calcular(){
    let ponto1 = document.getElementById("pontos1");
    let ponto2 = document.getElementById("pontos2");
    let ponto3 = document.getElementById("pontos3");
    let ponto4 = document.getElementById("pontos4");


    let sorteio = Math.floor(Math.random() * 4);

    if (sorteio == 0){
        part1++;
        ponto1.innerHTML = part1;
    }
    else if (sorteio == 1){
        part2++;
        ponto2.innerHTML = part2;
    }
    else if (sorteio == 2){
        part3++;
        ponto3.innerHTML = part3;
    }
    else if (sorteio == 3){
        part2++;
        ponto4.innerHTML = part4;
    }

    if (part1 == 10){
        alert("Grupo 1 venceu")
    }
    else if (part2 == 10){
        alert ("Grupo 2 venceu")
    }
    else if (part3 == 10){
        alert ("Grupo 3 venceu")
    }
    else if (part4 == 10){
        alert("Grupo 4 venceu")
    }
}