CREATE TABLE IF NOT EXISTS habits (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  category VARCHAR(30) NOT NULL DEFAULT 'productivity',
  reminder_time TIME,
  goal_days SMALLINT[] NOT NULL DEFAULT ARRAY[1,2,3,4,5,6,0],
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS checkins (
  id BIGSERIAL PRIMARY KEY,
  habit_id BIGINT NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
  checkin_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(habit_id, checkin_date)
);

CREATE INDEX IF NOT EXISTS checkins_habit_date_idx ON checkins(habit_id, checkin_date DESC);
