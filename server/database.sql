CREATE TABLE users(
  id SERIAL PRIMARY KEY,
  username VARCHAR(32) NOT NULL UNIQUE,
  passhash VARCHAR NOT NULL,
  user_id VARCHAR NOT NULL UNIQUE
);

insert into users(username, passhash) VALUES ($1, $2)