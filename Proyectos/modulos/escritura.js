const { error } = require('console');
const fs = require('fs');
const { json } = require('stream/consumers');

let data = {
    "juegos": [{
        "precio": "700",
        "nombre": "fifa"
        },
    {
        "precio": "1000",
        "nombre": "Gears"
    },{
        "precio": "500",
        "nombre": "mario cars"
    },{
        "precio": "2000",
        "nombre": "fornite"
    }]
};

let jsonData = JSON.stringify(data);
console.log(jsonData);
console.log(typeof(jsonData));
fs.writeFile('./data/juegos.json', jsonData, (error)=>{
    if(error){
        console.log('Error: ${error}');
    }else{
        console.log('Archivo JSON generado correctamente');
    }
});