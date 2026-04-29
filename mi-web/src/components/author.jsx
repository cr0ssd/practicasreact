import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function Author() {
    const { id_author } = useParams();
    const [author, setAuthor] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`http://localhost:8000/authors/${id_author}`, {
            method: "GET",
            credentials: "include"
        })
        .then((res) => {
            if (res.status === 401) {
                navigate('/login');
            }
            return res.json();
        })
        .then((data) => setAuthor(data))
        .catch((error) => console.log(error));
    }, [id_author, navigate]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 font-sans">
            <div className="w-full max-w-xl bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center mt-12">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-6 uppercase tracking-wide">
                    {author.nombre || author.name || 'Información del Autor'}
                </h1>
                
                <div className="space-y-3 mb-10">
                    <p className="text-lg text-gray-600">{author.fecha_nacimiento || author.birth_date}</p>
                    <p className="text-lg text-gray-600">{author.telefono || author.phone}</p>
                    <p className="text-lg text-gray-600 font-medium">{author.correo || author.email}</p>
                </div>

                <div className="flex justify-center gap-4">
                    <Link to="/" className="text-white bg-black hover:bg-gray-800 transition-colors px-6 py-3 rounded-lg font-semibold shadow-sm">
                        Volver al Blog
                    </Link>
                </div>
            </div>
        </div>
    );
}