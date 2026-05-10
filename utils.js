
export function parsearArgumentos(argsArray){

    const [verboRequest, endpoint, ...requestBody] = argsArray;

    const argumentos = {
        verboRequest: verboRequest,
        endpoint: endpoint.slice(0,8),
        urlParams: endpoint.length > 7 ? parseInt(endpoint.trim().slice(9)) : null,
        requestBody: parsearRequestBody(requestBody)
    }
    return argumentos;
}


//Auxiliar
function parsearRequestBody(bodyArray){
    let resultado;
    if(bodyArray.length !== 0 ){
        const [title, price,category] = bodyArray;
        resultado = {title,price,category}
    }else{
        resultado = null
    }
    return resultado
}