const express = require('express');
const cors = require('cors');
const pgp = require('pg-promise')();
const multer = require('multer');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);

const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

const cn = {
    host: 'localhost',
    port: 5432,
    database: 'blog',
    user: 'postgres',
    password: 'postgres',
    allowExitOnIdle: true
};
const db = pgp(cn);

app.use(session({
    store: new pgSession({
        pgPromise: db, 
    }),
    secret: 'hola',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 10 * 60 * 1000, secure: false } 
}));

const authenticateSession = (req, res, next) => {
    if (req.session.id_author) {
        next();
    } else {
        res.sendStatus(401);
    }
};

const storage = multer.diskStorage({
    destination: '../mi-web/public/img/',
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
});
const upload = multer({ storage: storage });

app.post('/login', upload.none(), (req, res) => {
    const { username, password } = req.body;
    
    db.oneOrNone("SELECT * FROM author1 WHERE username = $1", [username])
        .then((data) => {
            if (data != null) {
                if (data.password === password) {
                    req.session.id_author = data.id_author;
                    req.session.save(function (err) {
                        if (err) return res.status(500).send('Error guardando sesión');
                        res.send(req.session);
                    });
                } else {
                    res.status(401).send('Invalid credentials');
                }
            } else {
                res.status(401).send('Invalid email/password');
            }
        })
        .catch((error) => console.log('ERROR: ', error));
});

app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).send('Failed to destroy session');
        res.send('Session destroyed');
    });
});

app.get('/posts', (req, res) => {
    db.any('SELECT * FROM post1')
        .then((data) => res.json(data))
        .catch((error) => console.log(error));
});

app.get('/posts/:id_post', (req, res) => {
    db.one('SELECT * FROM post1 WHERE id_post = $1', [req.params.id_post])
        .then((data) => res.json(data))
        .catch((error) => console.log(error));
});

app.get('/authors/:id_author', authenticateSession, (req, res) => {
    db.one('SELECT * FROM author1 WHERE id_author = $1', [req.params.id_author])
        .then((data) => res.json(data))
        .catch((error) => console.log(error));
});

app.post('/posts/new', upload.single('image'), (req, res) => {
    const imageName = req.file.originalname.split('.')[0];
    db.none("INSERT INTO post1 (title, date, image, text, id_author) VALUES($1, $2, $3, $4, 1)", 
        [req.body.title, req.body.date, imageName, req.body.text])
        .then(() => res.send({ message: 'Post agregado correctamente' }))
        .catch((error) => console.log(error));
});

app.listen(8000, () => {
    console.log('Servidor corriendo en el puerto 8000');
});