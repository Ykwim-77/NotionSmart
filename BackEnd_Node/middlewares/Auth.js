import express from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js'

const app = express()   

// const prisma = new PrismaClient()



 export default async function Auth( req, res, next) {
    const AuthHeader = req.headers.authorization; // aqui pega o token "sujo" dos headers e salva


    if (!AuthHeader){
        return res.json("Token não foi enviado!!")
    }



    const token = AuthHeader.split(" ")[1] // aqui "limpa" o token pegando apenas o token, o split transforma em lista
                                           // e depois pega apenas o token que é o [indice 1]
        try{
            const decodificado = jwt.verify(token, "Segredo")  // aqui vai decodificar o token com palavra chave
        
            const usuarioVerify = await prisma.usuario.findUnique({ // aqui acha se tem algum usuário com o mesmo id e email que veio
                where:{
                    id: decodificado.id,
                    email: decodificado.email
                }
            })
            if (!usuarioVerify){ // caso não ache, ira retornar que não foi encontrado
                return res.status(404).json({MSG: "Usuário não encontrado após verificação!"})
            }
            req.usuario = decodificado.id

            next()



        }catch{// se der pau, tem o catch para dar uma segurada 
            return res.status(401).json(
                {
                    MSG: "algum erro ai piá!(no auth no login)"
                }
            )
        }





}
