import React from 'react';
import { Link } from 'react-router-dom';

function Cards({ data }) {
    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col border border-gray-100">
            <Link to={`/blog/${data.id_post}`} className="flex flex-col flex-grow">
                {data.image && (
                    <div className="h-48 w-full overflow-hidden bg-gray-100">
                        <img 
                            src={`/img/${data.image}.jpg`} 
                            alt={data.title} 
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}
                
                <div className="p-6 flex flex-col flex-grow">
                    <span className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                        {data.date}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {data.title}
                    </h3>
                    {data.text && (
                        <p className="text-sm text-gray-600 line-clamp-3">
                            {data.text}
                        </p>
                    )}
                </div>
            </Link>
        </div>
    );
}

export default Cards;