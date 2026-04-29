CREATE TABLE author1 (
    id_author SERIAL PRIMARY KEY,
    name VARCHAR(100),
    lastname VARCHAR(100),
    date_of_birth DATE,
    email VARCHAR(100),
    phone_number VARCHAR(20),
    username VARCHAR(50),
    password VARCHAR(50)
);

INSERT INTO author1 (name, lastname, date_of_birth, email, phone_number, username, password) VALUES
('Isaac', 'Martinez', '2005-05-19', 'isaac@mail.com', '2221234567', 'isaacm', 'isaac123');

CREATE TABLE post1 (
    id_post SERIAL PRIMARY KEY,
    title VARCHAR(150),
    date DATE,
    image VARCHAR(100),
    text TEXT,
    id_author INTEGER REFERENCES author1(id_author)
);

INSERT INTO post1 (title, date, image, text, id_author) VALUES
('naranja', '2023-12-01', 'naranja', 'Este es un gatito naranja muy amigable y juguetón. Siempre está buscando comida y cariño.', 1),
('negro', '2023-12-02', 'negro', 'Un hermoso gato negro, muy elegante y misterioso. Le encanta dormir bajo el sol.', 1),
('persa', '2023-12-03', 'persa', 'El gato persa es conocido por su pelaje largo y carácter tranquilo. Es el rey de la casa.', 1),
('tuxedo', '2023-12-04', 'tuxedo', 'Un gato con apariencia de llevar esmoquin, ¡siempre listo para una fiesta de gala o para pedir más croquetas!', 1);

CREATE TABLE "session" (
  "sid" varchar NOT NULL COLLATE "default",
  "sess" json NOT NULL,
  "expire" timestamp (6) NOT NULL
) WITH (OIDS=FALSE);

ALTER TABLE "session" ADD CONSTRAINT "session_pkey" PRIMARY KEY ("sid") NOT DEFERRABLE INITIALLY IMMEDIATE;
CREATE INDEX "IDX_session_expire" ON "session" ("expire");
