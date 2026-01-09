import React from 'react'
import { useState } from 'react'
import axios from 'axios'
export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    function handleSubmit(e) {
        e.preventDefault();
        console.log(email, password)
        axios.post("api", { email, password }).then((res) => {
            console.log(res)
        })
        setEmail("")
        setPassword("")
    }
    return (
        <div>
            <form className='form-container' onSubmit={handleSubmit}>
                <div className='form-field'>
                    <label >Email: </label>
                    <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className='form-field'>
                    <label >Password: </label>
                    <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button>Login</button>
            </form>
        </div>
    )
}
