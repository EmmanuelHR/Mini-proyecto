
const fs = require('fs');

let data = fs.readFileSync('./data/info.json');
let info = JSON.parse(data);
console.log(info);

