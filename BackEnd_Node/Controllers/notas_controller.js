import prisma from '../lib/prisma.js'


async function listar_todos_blocos(req, res){
    try{
        const usuarioId = Number(req.usuario) // aqui pega o req do usuario vindo do middleware e tranforma em number
                                              // onde eu salvei com req.usuario = decodificado.id

        const notas = await prisma.note.findMany({ //procura todos, porém com filtro por usuário
            where:{
                usuarioId: usuarioId
            }
        });

        return res.status(200).json(notas)
    }catch(error){
        return res.status(500).json({pegarNotas:"deu pau pra pegar todas as notas ", error})
    }
}
async function Criar_nota(req, res){
    const {titulo, conteudo} = req.body;
    const usuarioId = Number(req.usuario)
    console.log(usuarioId)



    await prisma.note.create({
        data:{
            titulo: titulo,
            conteudo: conteudo,
            usuarioId: usuarioId
        }
    });
    return res.status(201).json({MSG: "A nota foi criada!!"})
}

async function PegarUmaNota(req, res){
    const id = Number(req.params.id)
    const nota = await prisma.note.findUnique({
        where:{
            id: id
        }
    })
    return res.status(200).json(nota)

}

async function EditarNota(req,res){
    const id = Number(req.params.id)
    const {titulo, conteudo} = req.body

    const nota = await prisma.note.update({
        where:{
            id: id
        },
        data:{
            titulo: titulo,
            conteudo: conteudo
        }
    })

    return res.status(200)
}

async function DeletarNota(req, res){
    const id = Number(req.params.id)

    const nota = await prisma.note.findUnique({
        where:{
            id: id
        }
    })
    await prisma.note.delete({
        where:{
            id: id
        }
    })
    console.log(nota)
    return res.status(200).json(nota)
}



export default {listar_todos_blocos, Criar_nota, PegarUmaNota, EditarNota, DeletarNota }