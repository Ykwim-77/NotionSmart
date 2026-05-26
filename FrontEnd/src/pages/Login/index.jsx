import React, { useRef } from "react";
import {useState, useEffect } from "react";
import './style.css'
import { Navigate, useParams } from "react-router-dom";
import api from './../../services/api'
import {useNavigate} from 'react-router-dom'

function Login(){
    const navigate = useNavigate()

    const emailRef = useRef()
    const senhaRef = useRef()

    async function Login(e) {
        e.preventDefault();
        const resposta = await api.post('/user/login', {
            email: emailRef.current.value,
            senha: senhaRef.current.value
        })
    
        localStorage.setItem("token", resposta.data.token)
        
        navigate(`/notas`)

    }


    return(
        <div id="login-body">
            <div id="login-card">
                <form onSubmit={Login}>
                    <label htmlFor="email" id="label-login-email">Informe o seu Email</label>
                        <input type="email" name="email" id="login-email" placeholder="Informe o seu email aqui!" ref={emailRef}/>
                    <label htmlFor="password" id="label-login-senha"></label>
                        <input type="password" id="login-password" name="password" placeholder="Informe a sua senha aqui!" ref={senhaRef} />
                        <button id="login-button" type="submit" onClick={Login}>Login</button>
                </form>
            </div>

        </div>
    )
}

export default Login