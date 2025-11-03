-- Seed script for nutrition tracking database
-- Run this after setting up your database

-- Insert sample foods
INSERT INTO foods (id, name, brand, calories, protein, carbs, fat, fiber, sugar, sodium) VALUES
('food_1', 'Chicken Breast', 'Generic', 165, 31, 0, 3.6, 0, 0, 74),
('food_2', 'Brown Rice', 'Generic', 111, 2.6, 23, 0.9, 1.8, 0.4, 5),
('food_3', 'Broccoli', 'Generic', 34, 2.8, 7, 0.4, 2.6, 1.5, 33),
('food_4', 'Salmon', 'Generic', 208, 20, 0, 13, 0, 0, 59),
('food_5', 'Sweet Potato', 'Generic', 86, 1.6, 20, 0.1, 3, 4.2, 6),
('food_6', 'Greek Yogurt', 'Generic', 59, 10, 3.6, 0.4, 0, 3.2, 36),
('food_7', 'Almonds', 'Generic', 579, 21, 22, 50, 12, 4.4, 1),
('food_8', 'Banana', 'Generic', 89, 1.1, 23, 0.3, 2.6, 12, 1),
('food_9', 'Oats', 'Generic', 389, 17, 66, 7, 11, 1, 2),
('food_10', 'Spinach', 'Generic', 23, 2.9, 3.6, 0.4, 2.2, 0.4, 79);

-- Insert sample user (you can modify this)
INSERT INTO users (id, email, name, role) VALUES
('user_1', 'demo@example.com', 'Demo User', 'USER'),
('admin_1', 'admin@example.com', 'Admin User', 'ADMIN');

-- Insert sample nutrition goals
INSERT INTO nutrition_goals (id, user_id, calories, protein, carbs, fat, is_active) VALUES
('goal_1', 'user_1', 2000, 150, 200, 67, true);
