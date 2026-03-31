const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "simul.saep",     
    user: "root",          
    password: "senha123",  
    database: "simul.saep" 
});

conexao.connect((err) => {
    if (err) {
        console.error("Erro ao conectar no banco:", err);
        return;
    }
    console.log("Conectado ao banco de dados!");
});

module.exports = conexao;
