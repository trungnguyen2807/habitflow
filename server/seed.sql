INSERT INTO habits (name, description, category, reminder_time, goal_days)
SELECT seed.name, seed.description, seed.category, seed.reminder_time::time, seed.goal_days
FROM (VALUES
  ('Drink 2 liters of water', 'Stay hydrated throughout the day.', 'health', '08:00', ARRAY[1,2,3,4,5,6,0]::smallint[]),
  ('Meditate for 10 minutes', 'Start the morning with a quiet moment.', 'mindfulness', '07:00', ARRAY[1,2,3,4,5,6,0]::smallint[]),
  ('Read 20 pages', 'Continue reading any book currently in progress.', 'learning', '21:00', ARRAY[1,2,3,4,5,6,0]::smallint[]),
  ('Plan tomorrow', 'Choose the three most important tasks.', 'productivity', '22:00', ARRAY[1,2,3,4,5]::smallint[])
) AS seed(name, description, category, reminder_time, goal_days)
WHERE NOT EXISTS (SELECT 1 FROM habits);

INSERT INTO checkins (habit_id, checkin_date)
SELECT h.id, day::date
FROM habits h
CROSS JOIN generate_series(CURRENT_DATE - 11, CURRENT_DATE, INTERVAL '1 day') AS day
WHERE h.name = 'Drink 2 liters of water'
ON CONFLICT DO NOTHING;

INSERT INTO checkins (habit_id, checkin_date)
SELECT h.id, day::date
FROM habits h
CROSS JOIN generate_series(CURRENT_DATE - 6, CURRENT_DATE, INTERVAL '1 day') AS day
WHERE h.name = 'Meditate for 10 minutes'
ON CONFLICT DO NOTHING;

INSERT INTO checkins (habit_id, checkin_date)
SELECT h.id, day::date
FROM habits h
CROSS JOIN generate_series(CURRENT_DATE - 4, CURRENT_DATE - 1, INTERVAL '1 day') AS day
WHERE h.name = 'Read 20 pages'
ON CONFLICT DO NOTHING;

INSERT INTO checkins (habit_id, checkin_date)
SELECT h.id, day::date
FROM habits h
CROSS JOIN generate_series(CURRENT_DATE - 3, CURRENT_DATE - 1, INTERVAL '1 day') AS day
WHERE h.name = 'Plan tomorrow'
ON CONFLICT DO NOTHING;
