import prisma from '../lib/prisma.js'
import jwt from 'jsonwebtoken'

async function Login(req, res) {
    const { email, senha } = req.body;
    try{
        const usuarioAchado = await prisma.usuario.findFirst({
            where:{
                email: email
            }
        })
        if(!usuarioAchado){
            return res.status(404).json("usuario não foi encontrado!!")
        }

        const usuario = await prisma.usuario.findFirst({
            where:{
                email: email,
                senha: senha
            }
        })
        if(!usuario){
            return res.status(404).json("email ou senha incorretos!!")
        }


        const usuarioEmail = usuario.email
        const UsuarioSenha = usuario.senha


        // aqui verifica o usuario e manda o token jwt
        if (usuarioEmail == email && UsuarioSenha == senha){
            const token = jwt.sign({
                id: usuario.id,
                email: usuario.email
            },
            "Segredo",
            {
                expiresIn: "1h"
            }
        
        );



         return res.json({"usuario validado no sistema!!": '', "token": token})
        }


    }catch(error){
        return res.status(500).json({"deu pau no servidor, da uma olhada nesse erro: ": error,})
    }


    
}
export default {Login}