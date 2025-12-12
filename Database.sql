CREATE DATABASE recipe_db;


CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  bio TEXT,
  avatar VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Recipes
CREATE TABLE recipes (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  ingredients JSONB,
  steps JSONB,
  cooking_time INT,
  servings INT,
  difficulty VARCHAR(20),
  photos JSONB,
  nutrition JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Follows
CREATE TABLE follows (
  id SERIAL PRIMARY KEY,
  follower_id INT REFERENCES users(id),
  following_id INT REFERENCES users(id)
);

-- Likes
CREATE TABLE likes (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  recipe_id INT REFERENCES recipes(id)
);

-- Comments
CREATE TABLE comments (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  recipe_id INT REFERENCES recipes(id),
  comment TEXT,
  rating INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Meal Planner
CREATE TABLE meal_plans (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  plan JSONB,
  week_start DATE
);

-- Shopping Lists
CREATE TABLE shopping_lists (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  items JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

select * from users
select * from recipes
select * from shopping_lists
select * from meal_plans
select * from follows
select * from likes