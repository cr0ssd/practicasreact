import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Blog from './components/blog';
import Post from './components/post';
import Author from './components/author';
import NewPost from './components/newpost';
import Login from './components/login';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Blog />} />
          <Route path="/blog/:id_post" element={<Post />} />
          <Route path="/author/:id_author" element={<Author />} />
          <Route path="/new" element={<NewPost />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;