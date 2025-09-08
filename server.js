import express from "express";
import dotenv from "dotenv";
import heroisRoutes from "./src/routes/heroisRoutes.js"
import viloesRoutes from "./src/routes/viloesRoutes.js"
// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3000;

// Rota principal GET para "/"
app.get("/", (req,res) => {
    res.send("🚀servidor funcionando")
}) 
app.use("/herois", heroisRoutes);
app.use("/viloes", viloesRoutes);

app.listen(serverPort, () => {
    console.log(`🦸‍♂️ Servidor rodando em http://localhost:${serverPort} 🦸‍♂️`);
});