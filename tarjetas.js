document.getElementById("btn").onclick = () => crearTarjeta();

function crearTarjeta(){
    let conten = "";
    let divT = document.getElementById("tarjeta");
    let input1 = document.getElementById("txtDesde").value;
    let input1Entero = parseInt(input1);
    let input2 = document.getElementById("txtHasta").value;
    let input2Entero = parseInt(input2);
    let input3 = document.getElementById("txtSalto").value;
    let input3Entero = parseInt(input3);
    for(let i = input1Entero; i <= input2Entero; i += input3Entero){
        conten += "<div class='item'>" + i + "</div>";
    }
    divT.innerHTML = conten;
}
