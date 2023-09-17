CREATE TABLE users(
  id SERIAL PRIMARY KEY,
  username VARCHAR(32) NOT NULL UNIQUE,
  passhash VARCHAR NOT NULL
);

insert into users(username, passhash) VALUES ($1, $2)