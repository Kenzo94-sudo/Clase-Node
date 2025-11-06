console.log("HOLA MUNDO")
const num1 = 1
const num2 = 2

console.log(num1 + num2)

/* en base a una lista de objetos(colores) 
genera una nueva funcion que retorne 
todas aquellos colores que inicien con la letra a */

const colores = ["azul" , "naranja" , 
    "amarillo", "negro" , "ambar" , "rosado"]

const filtrarColores = (colores) => {
    //recorre los colores
    let coloresFiltrados = []

    colores.map((e)=> { //map() para recorrer un arreglo 
        //(e) investigar
        const arrayElements = e.split("")
        const primerElement = arrayElements[0]
      
        if (primerElement === 'a'){
            coloresFiltrados.push(e) // agregar a coloresFiltrados
        }
        
    }) 
    console.log(coloresFiltrados)
}
filtrarColores(colores)

/* [a,z,u,l]
   "naranja" , 
    "amarillo", 
    "negro" , 
    "ambar" , 
    "rosado" */

    /*  const arrayElements = e.split("")
        console.log(arrayElements)
        ['a', 'z', 'u', 'l']

['n', 'a', 'r', 'a', 'n', 'j', 'a']

(8) ['a', 'm', 'a', 'r', 'i', 'l', 'l', 'o']

(5) ['n', 'e', 'g', 'r', 'o']

(5) ['a', 'm', 'b', 'a', 'r']

(6) ['r', 'o', 's', 'a', 'd', 'o'] */

/*(3) ['azul', 'amarillo', 'ambar']*/

console.log({
    name:"Poke API",
    version: "1.1",
    pokemones: ["bulbasaur",
        "ivysaur",
        "venusaur"]
})