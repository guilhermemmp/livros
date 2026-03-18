const express = require('express');
const sequelize = require('./database/db');
const cors = require('cors');
const LivroControllers = require('./controllers/LivroControllers');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/livros', LivroControllers);

async function startServer(){
    try{
        await sequelize.authenticate();
        console.log('Conexão com o banco de dados estabelecida com sucesso.');
        await sequelize.sync();
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    }catch(error){
        console.error('Erro ao conectar com o banco de dados:', error);
    }
}

startServer();