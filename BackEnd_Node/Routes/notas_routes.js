import express from 'express';
import  controller  from '../Controllers/notas_controller.js'
import Auth from '../middlewares/Auth.js'


const router_notas = express.Router();

router_notas.get("/listar", Auth, (req,res) => {
    controller.listar_todos_blocos(req,res);
});

router_notas.post("/Criar", Auth, (req, res) =>{
    controller.Criar_nota(req, res);
})

router_notas.get("/PegarUmaNota/:id", (req, res)=>{
    controller.PegarUmaNota(req,res);
})
router_notas.patch("/EditarNota/:id", (req, res)=>{
    controller.EditarNota(req, res);
})
router_notas.delete("/DeleteNota/:id", (req, res)=>{
    controller.DeletarNota(req,res);
})

export default router_notas