CREATE TABLE habit_checks (
	id UUID DEFAULT uuidv7(),
	habit_id UUID NOT NULL,
	check_date DATE NOT NULL,
	created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
	CONSTRAINT pk_habit_checks PRIMARY KEY ( id ),
	CONSTRAINT fk_habit_checks_habit FOREIGN KEY ( habit_id ) REFERENCES habits ( id ) ON DELETE CASCADE,
	CONSTRAINT uq_habit_checks_habit_date UNIQUE ( habit_id, check_date )
);