import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function NewPost() {
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [text, setText] = useState("");
    const [image, setImage] = useState(null);
    const navigate = useNavigate();

    function handleFile(e) {
        const fileInfo = {
            file: e.target.files[0],
            filename: e.target.files[0].name
        };
        setImage(fileInfo);
    }

    function handleSubmit(e) {
        e.preventDefault();
        
        const formInfo = new FormData();
        formInfo.append('title', title);
        formInfo.append('date', date);
        formInfo.append('text', text);
        formInfo.append('image', image.file, image.filename);

        fetch("http://localhost:8000/posts/new", {
            method: "POST",
            body: formInfo,
        })
        .then(() => navigate("/"))
        .catch((error) => console.log(error));
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 font-sans">
            <div className="w-full max-w-2xl bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Nuevo Post</h1>
                    <Link to="/" className="text-sm font-semibold text-gray-500 hover:text-black transition-colors">
                        Cancelar
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Título:</label>
                        <input 
                            type="text" 
                            required
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            className="w-full rounded-lg border-gray-300 bg-gray-50 border outline-none focus:border-black focus:ring-black px-4 py-3 transition-all"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Fecha:</label>
                        <input 
                            type="date" 
                            required
                            value={date} 
                            onChange={(e) => setDate(e.target.value)} 
                            className="w-full rounded-lg border-gray-300 bg-gray-50 border outline-none focus:border-black focus:ring-black px-4 py-3 transition-all"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Imagen (Sube un archivo .jpg):</label>
                        <input 
                            type="file" 
                            accept=".jpg, .jpeg"
                            required
                            onChange={handleFile} 
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 transition-all cursor-pointer"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700">Texto:</label>
                        <textarea 
                            required
                            rows="5"
                            value={text} 
                            onChange={(e) => setText(e.target.value)} 
                            className="w-full rounded-lg border-gray-300 bg-gray-50 border outline-none focus:border-black focus:ring-black px-4 py-3 transition-all resize-none"
                        ></textarea>
                    </div>

                    <button 
                        type="submit" 
                        className="w-full mt-4 bg-black text-white font-semibold py-4 rounded-lg shadow-sm hover:bg-gray-800 transition-colors"
                    >
                        Crear Post
                    </button>
                </form>
            </div>
        </div>
    );
}