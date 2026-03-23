-- Personas (beneficiarios)
CREATE TABLE personas (
    id SERIAL PRIMARY KEY,
    dni VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL
);

-- Registro diario de ranchos
CREATE TABLE ranchos (
    id SERIAL PRIMARY KEY,
    fecha DATE NOT NULL,
    cantidad INTEGER NOT NULL,
    disponibles INTEGER
);

-- Entregas
CREATE TABLE entregas (
    id SERIAL PRIMARY KEY,
    persona_id INTEGER REFERENCES personas(id),
    fecha DATE NOT NULL,
    foto TEXT
);