CREATE TABLE users (
	id uuid DEFAULT uuidv7(),
	name VARCHAR(100) NOT NULL,
	email VARCHAR(150) NOT NULL,
	password_hash VARCHAR(100) NOT NULL,
	birth_date DATE NOT NULL,
	created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
	CONSTRAINT pk_users PRIMARY KEY ( id ),
	CONSTRAINT uq_users_email UNIQUE ( email )
);