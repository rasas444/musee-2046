CREATE TABLE IF NOT EXISTS rooms(id text PRIMARY KEY,name text NOT NULL,blurb text NOT NULL,pos int NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS exhibits(id text PRIMARY KEY,room_id text NOT NULL REFERENCES rooms(id),year int NOT NULL CHECK(year BETWEEN 2006 AND 2046),title text NOT NULL,summary text NOT NULL,detail text NOT NULL,likes int NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS guestbook(id serial PRIMARY KEY,name text NOT NULL CHECK(char_length(name)<=40),message text NOT NULL CHECK(char_length(message)<=280),created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS exhibits_room_idx ON exhibits(room_id);
