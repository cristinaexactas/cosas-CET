/*
practicas VARIABLES
1) solicitar al usuario dos numeros, sumarlos y mostrar el resultado
2) solicitar al usuario nombre y apellido y mostrarlos
3) solicitar al usuario su edad, calcular año de nacimiento y mostrarlo en pantalla

practicas VARIABLES, CONDICIONALES Y METODOS DEL NAVEGADOR
4) un algo que le consulte a la usuaria que topping quiere para su helado y en base
    a su respuesta, devolvr lo que costara
5) un algo para la inscripcion a un curso: prov en la que vive y edad, si vive en bs as o CABA
  y tiene entre 18 y 23 puede iscribirse  
6) un algo para preparar una receta, preg si tiene uno a uno los ingredientes para usar e ir 
    almacenando en una variable aquellos que responda negativamente. Finalmente, mostrar
    que ingredientes debe ir a comprar.
7) un algo para sacar la licencia de conducir: solicitar edad, si tiene mas de 18 => recibe licencia
    caso contrario no. salvo que tenga mas de 16 y tenga permiso de adultos para hacerlo
*/

// ACTIVIDAD 1
function suma(){
    let primer_numero = Number(prompt("ingrese un numero"))
    let segundo_numero = Number(prompt("ingrese otro numero"))
    alert("la suma de" + " " + primer_numero + " " + "y" + " " + segundo_numero + " " + "es" +" " + (primer_numero + segundo_numero))
}
// ACTIVIDAD 2
function identidad(){
    let nombre = prompt("Ingrese su nombre")
    let apellido = prompt("Ingrese su apellido")
    alert("Su identidad es" + " " + nombre + " " + apellido)
}
// ACTIVIDAD 4
function topping(){
    let oreo = 50
    let chocolate = 100
    let salsa = 70
    let helado = 2000
    let conocer_topping = prompt("Ingrese prompt")
    if (conocer_topping == "oreo"){
        return helado + oreo
    } else if (conocer_topping == "chocolate"){
        return helado + chocolate
    } else if (conocer_topping == "salsa"){
        return helado + salsa
    }else{
            return "No tenemos este topping, lo sentimos. El helado sin topping cuesta $" + helado;
    }
}
// ACTIVIDAD 5
function participante_valida(){
    let provincia = prompt("Ingrese su provincia de residencia").toLocaleLowerCase()
    let edad = Number(prompt("Ingrese su edad"))
    if((edad>18 && edad <23) && (provincia == "caba" || provincia == "buenos aires")){
        return "Podes inscribirte"
    }else{
        return "Lo sentimos. No puedes participar"
    }
}
// ACTIVIDAD 6
function receta_budin(){
    let faltantes = []
    let ingredientes = ["Huevos", "azucar", "harina", "aceite", "esencia de vainilla"]
    for (let ingrediente of ingredientes){
        let respuesta = prompt("¿Tengo"+ " "+ ingrediente + " " +"?").toLocaleLowerCase()
        if (respuesta == "si"){
            continue
        }else{
            faltantes.push(ingrediente) 
        }
        for (let ingrediente of faltantes) {
            console.log(ingrediente)
    }
}
}
