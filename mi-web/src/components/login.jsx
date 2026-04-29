import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        
        const formInfo = new FormData();
        formInfo.append("username", username);
        formInfo.append("password", password);

        fetch("http://localhost:8000/login", {
            method: "POST",
            credentials: "include",
            body: formInfo,
        })
        .then((res) => {
            if (!res.ok) throw new Error('Credenciales inválidas');
            return res.json();
        })
        .then((data) => {
            navigate('/author/' + data.id_author);
        })
        .catch((error) => {
            console.log(error);
            alert("Usuario o contraseña incorrectos");
        });
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 font-sans">
            <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight text-center mb-8">
                    Login
                </h1>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Usuario:</label>
                        <input 
                            type="text" 
                            required
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            className="w-full rounded-lg border-gray-300 bg-gray-50 border outline-none focus:border-black focus:ring-black px-4 py-3 transition-all"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Contraseña:</label>
                        <input 
                            type="password" 
                            required
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            className="w-full rounded-lg border-gray-300 bg-gray-50 border outline-none focus:border-black focus:ring-black px-4 py-3 transition-all"
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="w-full mt-4 bg-black text-white font-semibold py-4 rounded-lg shadow-sm hover:bg-gray-800 transition-colors"
                    >
                        Entrar
                    </button>
                </form>
            </div>
        </div>
    );
}