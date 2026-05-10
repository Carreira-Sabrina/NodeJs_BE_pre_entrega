const baseAPIUrl = "https://fakestoreapi.com/products"


export async function listarProductos(){

    try {
        const respuesta = await fetch(baseAPIUrl);
        const respuestaJson = await respuesta.json();
        //respuesta ok? 🦜
        
        return respuestaJson
    } catch (error) {
        console.log("Error: ", error)
    }
}

export async function obtenerProductoPorId(id) {

    //Don't worry, el id ya fue parseado como número
    try {
        const respuesta = await fetch(`${baseAPIUrl}/${id}`);
        const producto = await respuesta.json();
        //respuesta ok? 🦜
        
        return producto
    } catch (error) {
        console.log("Error: ", error)
    }
}

export async function crearProducto(requestBody) {
    try {
        const respuesta = await fetch(baseAPIUrl, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
        })

        if(!respuesta.ok){
            throw new Error(`Error: ${respuesta.status}`);
        }

        const data = await respuesta.json()
        return data;
        
    } catch (error) {
        console.log("Error intentando crear producto");
        console.error(error);
    }
}

export async function actualizarProducto (id,data) {
    
}


export async function eliminarProducto(id) {
    try {
        const respuesta = await fetch(`${baseAPIUrl}/${id}`,{method: "DELETE"});

        if(!respuesta.ok){
            if(!respuesta.ok){
                throw new Error(`Error: ${respuesta.status}`);
            }
        }

        const data = await respuesta.json();
        return data

    } catch (error) {
        console.log("Error intentando eliminar producto");
        console.error(error);
    }
}