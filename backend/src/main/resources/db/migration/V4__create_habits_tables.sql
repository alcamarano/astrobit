CREATE TABLE habits (
	id UUID DEFAULT uuidv7(),
	name VARCHAR(100) NOT NULL,
	description VARCHAR(300),
	created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
	user_id UUID NOT NULL,
	CONSTRAINT pk_habits PRIMARY KEY ( id ),
	CONSTRAINT fk_habits_user FOREIGN KEY ( user_id ) REFERENCES users ( id ) ON DELETE CASCADE
);

CREATE INDEX idx_habits_user_id ON habits ( user_id );

CREATE TABLE habit_days (
	habit_id UUID NOT NULL,
	day_of_week SMALLINT NOT NULL,
	CONSTRAINT pk_habit_days PRIMARY KEY ( habit_id, day_of_week ),
	CONSTRAINT fk_habit_days_habit FOREIGN KEY ( habit_id ) REFERENCES habits ( id ) ON DELETE CASCADE,
	CONSTRAINT ck_habit_days_day_of_week CHECK ( day_of_week BETWEEN 1 AND 7 )
);