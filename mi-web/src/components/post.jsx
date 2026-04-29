import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Post() {
    const { id_post } = useParams();
    const [post, setPost] = useState({});
    const [author, setAuthor] = useState({});

    useEffect(() => {
        fetch(`http://localhost:8000/posts/${id_post}`)
            .then((res) => res.json())
            .then((data) => {
                setPost(data);
                if (data.id_author) {
                    fetch(`http://localhost:8000/authors/${data.id_author}`)
                        .then((res) => res.json())
                        .then((authorData) => setAuthor(authorData));
                }
            });
    }, [id_post]);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4 font-sans">
            <div className="w-full max-w-3xl bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <Link to="/" className="text-sm font-semibold text-gray-500 hover:text-black mb-6 inline-block">
                    &larr; Volver al Inicio
                </Link>

                {post.image && (
                    <img
                        src={`/img/${post.image}.jpg`}
                        alt={post.title}
                        className="w-full h-80 object-cover rounded-xl mb-8 shadow-sm"
                    />
                )}
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{post.title}</h1>
                
                <h2 className="text-lg text-gray-600 mb-2">
                    Escrito por: <Link to={`/author/${post.id_author}`} className="text-blue-600 hover:underline font-medium">{author.nombre || author.name || post.id_author}</Link>
                </h2>
                
                <h2 className="text-sm text-gray-400 mb-8">{post.date}</h2>
                <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">{post.text}</p>
            </div>
        </div>
    );
}