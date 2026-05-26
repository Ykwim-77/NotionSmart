import { useState, useEffect, useRef } from 'react' // react hooks
import './style.css'
import api from '../../services/api.js'
import Nota from '../Nota'
import {useNavigate} from 'react-router-dom'



function Home() {
  const token = localStorage.getItem("token")
  const[notas, setNotas] = useState([])

  const[modalAberto, setModalAberto] = useState(false)
  const tituloRef = useRef()
  const conteudoRef = useRef()

    async function  criarNota() {

      await api.post('/notas/Criar', {
        titulo: tituloRef.current.value,
        conteudo:conteudoRef.current.value
      },
      {
        headers:{
          Authorization: `Bearer ${token}`
        }
      }
      )
      window.location.reload()
    }


  const navigate = useNavigate();
  async  function GetNotas(){ //async é por causa do await
    let notasFromAPI = await api.get('/notas/listar', {
      headers:{
        Authorization: `Bearer ${token}`
      }
    })


    setNotas(notasFromAPI.data)
  }

  function lidarComClique() {
    if(modalAberto === false){
      setModalAberto(true)
    }else{
      setModalAberto(false)
    }
  }


  useEffect(() => {
    GetNotas()
  }, [])


  return (
    <div id='body'>
      <button id='button-add' onClick={lidarComClique}>Adicionar Nota</button>
      {modalAberto && (
        <div id='modal-criar-nota'>
          <form >
            <button id='button-fechar' type='button' onClick={lidarComClique}>X</button>
            <label htmlFor="input-titulo">Informe o titulo: </label>
              <input type="text" ref={tituloRef} id='input-titulo'/>
            <label htmlFor="input-conteudo">informe o conteudo: </label>
            <input type="text" ref={conteudoRef} id='input-conteudo'/>
            <button id='button-create-nota' type='button' onClick={() => criarNota()}>Criar!</button>
          </form>
        </div>
      )}
       
      <div id='Card-Principal'>
      {notas.map(nota =>(
        <button id='Card-Nota' key={nota.id}  onClick={() => navigate(`/nota/${nota.id}`)}>
          <span id="titulo-card">{nota.titulo}</span>
          <p id="texto-card">{nota.conteudo.length > 50 ? nota.conteudo.slice(0, 100) + "...": nota.conteudo}</p>
        </button>
        ) )}
      </div>

      
    </div>

)
}
export default Home
