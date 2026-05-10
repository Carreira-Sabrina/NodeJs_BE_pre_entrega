import { listarProductos, obtenerProductoPorId,crearProducto, eliminarProducto,actualizarProducto } from "./crudOps.js";
import { parsearArgumentos } from "./utils.js";

//PARSEANDO ARGUMENTOS RECIBIDOS POR CONSOLA

const args = process.argv.slice(2);
//🦗🦗🦗🦗
console.log("ARGUMENTOS RECIBIDOS POR CONSOLA: ", args)


//Argumentos parseados en un objeto
const objetoArgumentos = parsearArgumentos(args);

console.log("OBJETO DE ARGUMENTOS")
console.log(objetoArgumentos)


//Desestructurando el objeto

const {verboRequest, endpoint, urlParams, requestBody} = objetoArgumentos;


////////////////////////////////////////////////////////////////////////

switch (verboRequest.toUpperCase()) {
    case "GET":
        //Hay que diferenciar entre listar todos los productos y traer uno en particular
        if(urlParams){
            //Esto está pidiendo un artículo por id, el id ya viene como número
            const producto = await obtenerProductoPorId(urlParams);
            console.log("******** DATOS DEL PRODUCTO BUSCADO ********")
            console.log(producto)
        }else{
            //Listar todos los productos
            const productos = await listarProductos()
            console.log("******** LISTADO DE PRODUCTOS ********");
            console.log(productos)
        }
        break;

    case "POST":
        //Sólo si hay requestBody
        if(requestBody){
            //const dataProducto = parsearRequestBody(requestBody);
            const nuevoProducto = await crearProducto(requestBody);
            console.log("EL NUEVO PRODUCTO ES: ")
            console.log(nuevoProducto)
        }else{
            console.log("LOS CAMPOS REQUERIDOS PARA CREAR UN PRODUCTO NO SON SUFICIENTES")
        }        
        break;
    case "PUT":
            
            //PROBLEMA... SI EL REQUEST BODY NO ES UN JSON COMO HAGO????🦜🦜🦜🦜
            //TODO: TRY THIS 🕵🏻‍♀️🕵🏻‍♀️🕵🏻‍♀️🕵🏻‍♀️🕵🏻‍♀️
        break;
    case "DELETE":
            if(urlParams){
                const respuesta = await eliminarProducto(urlParams);
                console.log(`ELIMINANDO PRODUCTO CON ID ${urlParams}`)
                console.log("******** DATOS DEL PRODUCTO ELIMINADO: ********");
                console.log(respuesta);
            }else{
                console.log("POR FAVOR INGRESA UN ID VÁLIDO DE PRODUCTO A ELIMINAR");
            }
        break;

    default:
        console.log("ASEGÚRATE DE INGRESAR GET, POST, PUT O DELETE como método HTTP")
        break;
}