import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Cards from './cards';

export default function Blog() {
    const [entries, setEntries] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetch("http://localhost:8000/posts")
            .then((res) => res.json())
            .then((posts) => setEntries(posts))
            .catch((error) => console.log(error));
    }, []);

    const filteredEntries = entries.filter((entry) =>
        entry.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="w-full max-w-4xl text-center mb-12">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                    <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 uppercase">
                        Blog de Mascotas
                    </h2>
                    <Link to="/new" className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors shadow-sm whitespace-nowrap">
                        + Crear Post
                    </Link>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <label className="text-sm font-medium text-gray-700">
                        Buscar por título:
                    </label>
                    <input 
                        type="text" 
                        placeholder="Ej. Gato naranja..."
                        className="w-full sm:w-72 rounded-lg border-gray-300 shadow-sm focus:border-black focus:ring-black px-4 py-2 transition-all duration-200 border outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            
            <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredEntries.length > 0 ? (
                    filteredEntries.map((entry) => (
                        <Cards key={entry.id_post} data={entry} />
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500 text-lg mt-8">
                        No se encontraron resultados para tu búsqueda.
                    </p>
                )}
            </div>
        </div>
    );
}