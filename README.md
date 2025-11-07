# Mini-proyecto
Lectura y escritura de datos

Con el formato de estructura de JSON se representa de manera legible y ligero para el intercambio de datos.

#CodigoLectura
-Se crea contenido JSON con arreglos con datos anidados
-Se declara el repositorio file system
-Se declara la variable "data"la cual se lea de manera sincrona y se indica la ruta del contenido JSON
-Se declara la variable "info" para convertir el contenido JSON a objeto con json.parse
-Se imprime la variable "info" convertida a objeto 
#FinCodigoLectura

#CodigoEscribir
-Se declara el repositorio file system
-Se crea el objeto "data" el cual tendra los datos de los objetos a crear
-Se declara la variable "jsonData" para convertir el objeto a un JSON con JSON.stringify
-Con el fs.writeFile se indica lo que se escribira dentro del archivo JSON
-Se coloca una funcion de error por si no se genera el archivo JSON.
#FinCodigoEscribir

