function success(data){
    return {status : "Success", data}
}

function error(message){
    return {status : "error", message}
}

module.exports = {success, error}