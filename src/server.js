import express from "express";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser"
import helmet from "helmet";
import rateLimit from "express-rate-limit"
import mysql from "mysql2/promise";
import "dotenv/config";
import multer from 'multer';

const app = express();
const TEMPO_SESSAO = 15;
const PORT = process.env.PORT || 3000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("Faltou criar o segredo JWT")
}

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

 
const upload = multer({
    storage: multer.memoryStorage()
})

app.use(express.static('public'));

app.post('/api/admin/adicionarImg/', upload.single('img'), async(req, res)=>{
    try{
        const img = req.file;
        if(!img){
            return res.status(400).json({
                erro: 'Preencha todos os campos.'
            })
        };
        await consultar(`
            INSERT INTO galeria (img, tipoMime)
            VALUES (?, ?),   
        `  [img.buffer, img.mimetype])
        res.status(201).json({mensagem: 'publicação de imagem realizada com sucesso'})
    }
    catch(erro){
        res.status(400).json({
            erro: 'erro na conexão no mysql'
        })
    }
})