// OBTENER ELEMENTOS DEL HTML
const RESULTADO = document.getElementById("resultado");//document = toda la página HTML ...getElementById() = busca un elemento por su id
const FORM = document.getElementById("btncito"); //FORM guarda el formulario.

// CLASE... sirve como plantilla para crear objetos, cada objeto tendrá: revisor: "", revisado: "", repositorio: ""
class Evaluadores {
  constructor(revisor, revisado, repositorio) {
    this.revisor = revisor;
    this.revisado = revisado;
    this.repositorio = repositorio;
  }
}

// ARRAY DE INTEGRANTES..Guarda toda la información de los alumnos, c/integrante es un objeto:
//Así podemos acceder a: integrantes[0].nombre...Resultado:"Aya" y Resultado:"https://github.com/ayaelo9?tab=repositories"
const integrantes = [
  {nombre: "Aya", repositorio: "https://github.com/ayaelo9?tab=repositories"},
  {nombre: "Cristian", repositorio: "https://github.com/xiles5?tab=repositories"},
  {nombre: "Cyrille", repositorio: "https://github.com/cyrille514?tab=repositories"},
  {nombre: "David", repositorio: "https://github.com/dayvip369?tab=repositories"},
  {nombre: "Guillermo", repositorio: "https://github.com/codeguille98?tab=repositories"},
  {nombre: "Jenifer", repositorio: "https://github.com/jenifer-al?tab=repositories"},
  {nombre: "Joelle", repositorio: "https://github.com/moussijoelle?tab=repositories"},
  {nombre: "Maximiliam", repositorio: "https://github.com/mx-2-d?tab=repositories"},
  {nombre: "Mohammed", repositorio: "https://github.com/MohammedZakhbat?tab=repositories"},
  {nombre: "Naomi", repositorio: "https://github.com/naomiquitosalazar-cyber?tab=repositories"},
  {nombre: "Natalia", repositorio: "https://github.com/Nataliya-stack?tab=repositories"},
  {nombre: "Yolanda", repositorio: "https://github.com/fontanillus?tab=repositories"},
  {nombre: "Yordano", repositorio: "https://github.com/Yordano108?tab=repositories"}
];


// FUNCIÓN PARA MEZCLAR ARRAY (Fisher-Yates)
//Desordena el array aleatoriamente. Ej:["Aya", "Cristian", "David"]... devolver:["David", "Aya", "Cristian"]..o:["Cristian", "David", "Aya"]
//const copia = [...array]; Crea una copia, si no hacemos esto: modificaríamos el array original.
function mezclarArray(array) {
  const copia = [...array];

  for (let i = copia.length - 1; i > 0; i--) {

//Math.floor(Math.random() * (i + 1))...genera índices aleatorios. Si: i = 10 entonces:Math.random() * 11 podría dar:7.8 
//Math.floor(7.8) devuelve: 7
    const j = Math.floor(Math.random() * (i + 1)); //Math.random() genera un número entre: 0 y 0.999999...
//Intercambio de posiciones
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// FUNCIÓN PRINCIPAL
function main() {
  const revisiones = []; //Aquí guardaremos los objetos de la clase. ¿los que REVISARAN?

  // Crear objetos con el revisor
  //Recorre todos los integrantes. Por ejemplo: {nombre:"Aya"} crea: new Evaluadores( "Aya", "", "") y lo añade al array "revisores" con (push). Resultado: [{revisor:"Aya", revisado:"", repositorio:""}]
  integrantes.forEach(persona => {
    revisiones.push(
      new Evaluadores(persona.nombre, "", "")
    );
  });

  //Generar asignaciones: Variables auxiliares.
  //let revisados = [];...Crea un array vacío donde se guardarán los integrantes mezclados.Luego, cuando ejecutamos:podría quedar así: { nombre: "David", ... }, { nombre: "Naomi", ... }, { nombre: "Aya", ... }, ...]

  let revisados = []; //Este array representa las personas que serán REVISADAS.
  let valido = true; //Es true cuando...

  do {
    revisados = mezclarArray(integrantes); //mezclarArray: Desordena el array aleatoriamente...integrantes:objetos con el revisor
    valido = true;

    for (let i = 0; i < integrantes.length; i++) {
      if (integrantes[i].nombre === revisados[i].nombre) {// Que nadie se revise a sí mismo
        valido = false;
        break;
      }
    }
  } while (!valido);//while (!valido)...Significa: mientras NO sea válido, seguir intentando y volver a do{...}


  // Asignar revisado y repositorio
  for (let i = 0; i < revisiones.length; i++) {
    revisiones[i].revisado = revisados[i].nombre;
    revisiones[i].repositorio = revisados[i].repositorio;
  }

  // Mostrar resultados
  RESULTADO.innerHTML = revisiones
    .map(
      revision => `
      <div class="mb-4 border-b pb-3">
        <p>
          <strong>${revision.revisor}</strong>
          revisará a
          <strong>${revision.revisado}</strong>
        </p>

        <a
          href="${revision.repositorio}"
          target="_blank"
          class="text-blue-600 hover:text-blue-800 underline"
        >
          Ver repositorio de  ${revision.revisado}<img src="./img/github.png" ></img>
        </a>
      </div>
    `
    )
    .join("");
}



// LISTENER
FORM.addEventListener("submit", (e) => { //cuando el usuario hace click en el boton, submit llama la funcion...main = función que se ejecuta*/
  e.preventDefault(); // evita recargar la página
  main();
});