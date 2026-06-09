const mysql = require ('mysql2')
const conexion = mysql.createConnection({
    host: 'localhost',     
    user: 'root',           
    password: '',           
    database: 'bdHospital'
});
conexion.connect((err)=> {
    if(err){
        console.log('Error conectando db')
        return}
        console.log ('conectando a la base de datos');
})
module.exports= conexion