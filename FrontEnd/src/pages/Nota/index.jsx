import React, { useRef } from "react";
import {useState, useEffect } from "react";
import './style.css'
import { Navigate, useParams } from "react-router-dom";
import api from './../../services/api'
import {useNavigate} from 'react-router-dom'

function Notas(){


    //chamando o Navigate
    const navigate = useNavigate();
    
    const [count, setCount] = useState(0)
    let {id} = useParams(); // aqui pega o id dos parametros(params) url né bobão
    const idNumber = Number(id)

    const [nota, setNota] = useState({}) //começa como null por ainda não ter o objeto
    const [notaDelete, setNotaDelete] = useState()

    const conteudoRef = useRef()
    const tituloRef = useRef()

    async function editNota(){
        await api.patch(`/notas/EditarNota/${idNumber}`,{
            titulo: tituloRef.current.value,
            conteudo: conteudoRef.current.value // o ".current.value" pega o valor atual, e é essencial para isso
        })
    }

    async function PegarNota(){

        const notaFromApi = await api.get(`/notas/PegarUmaNota/${idNumber}`)
        setNota(notaFromApi.data);
    }

    const [conteudo, setConteudo] = useState("")
    useEffect(()=>{
        PegarNota()
    }, [id])


     const  apertaEnter = (e) => {
    // Verifica se a tecla é Enter (13)
    // Dica: 'e.shiftKey' permite que Shift+Enter ainda pule linha
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); // Impede o pulo de linha
        editNota();       // Chama sua função de salvar

        alert("nota Salva!")

    }
};
    async function DeletarNota(){
        const retornoDelete = await api.delete(`/notas/DeleteNota/${idNumber}`);
        alert(`Nota ${retornoDelete.data.titulo} foi deletada!`);
        navigate('/notas');
    }


    return(
        <>
        <div id="body">
            <h2 
                className="titulo">
                    <textarea
                        name="titulo" 
                        id="titulo"
                        ref={tituloRef} 
                        defaultValue={nota.titulo} 
                        onKeyDown={apertaEnter}>
                    </textarea>
            </h2>
            <button id="button-delete" onClick={() => DeletarNota()}></button>
            <button id="button-voltar" onClick={() => navigate(`/notas`)}>Voltar</button>
            <form className=" form">
                    <textarea  ref={conteudoRef} name="conteudo" id="conteudo" defaultValue={nota?.conteudo} onKeyDown={apertaEnter} onChange={(e)=>setConteudo(e.target.value)}/>
            </form>
        </div>
        </>
    )

}

export default Notas