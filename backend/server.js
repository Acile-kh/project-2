import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "./config.js";
// import menuItems from "./data/menuItems.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// JWT Secret Key
const JWT_SECRET = "your-secret-key-change-in-production";

// Serve images from frontend folder
app.use("/images", express.static(path.join(__dirname, "../frontend/public/images")));

// API route for menu
app.get("/api/menu", async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT m.*, c.name as category_name 
            FROM menu_items m 
            LEFT JOIN categories c ON m.category_id = c.id
        `);
        res.json(rows);
    } catch (error) {
        console.error("Error fetching menu:", error);
        res.status(500).json({ error: "Database error fetching menu" });
    }
});

// API route for categories
app.get("/api/categories", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM categories");
        res.json(rows);
    } catch (error) {
        console.error("Error fetching categories:", error);
        res.status(500).json({ error: "Database error fetching categories" });
    }
});

// API route for menu by category
app.get("/api/menu/category/:categoryId", async (req, res) => {
    try {
        const { categoryId } = req.params;
        const [rows] = await db.query(`
            SELECT m.*, c.name as category_name 
            FROM menu_items m 
            LEFT JOIN categories c ON m.category_id = c.id
            WHERE m.category_id = ?
        `, [categoryId]);
        res.json(rows);
    } catch (error) {
        console.error("Error fetching menu by category:", error);
        res.status(500).json({ error: "Database error fetching menu items" });
    }
});

// API route for single menu item details (including ingredients)
app.get("/api/menu/:id", async (req, res) => {
    try {
        const { id } = req.params;
        // Get item details
        const [items] = await db.query(`
            SELECT m.*, c.name as category_name 
            FROM menu_items m 
            LEFT JOIN categories c ON m.category_id = c.id
            WHERE m.id = ?
        `, [id]);

        if (items.length === 0) {
            return res.status(404).json({ error: "Item not found" });
        }

        const item = items[0];

        // Get ingredients
        const [ingredients] = await db.query("SELECT * FROM ingredients WHERE menu_item_id = ?", [id]);
        item.ingredients = ingredients;

        res.json(item);
    } catch (error) {
        console.error("Error fetching item details:", error);
        res.status(500).json({ error: "Database error fetching item details" });
    }
});

//  AUTHENTICATION ROUTES

// Register/Signup Route
app.post("/api/auth/signup", async (req, res) => {
    try {
        const { username, email, firstName, lastName, phoneNumber, password, confirmPassword } = req.body;

        // Validation
        if (!username || !email || !firstName || !lastName || !phoneNumber || !password || !confirmPassword) {
            return res.status(400).json({ error: "All fields are required" });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ error: "Passwords do not match" });
        }

        if (password.length < 6) {
            return res.status(400).json({ error: "Password must be at least 6 characters long" });
        }

        // Check if user already exists
        const [existingUsers] = await db.query(
            "SELECT * FROM users WHERE email = ? OR username = ?",
            [email, username]
        );

        if (existingUsers.length > 0) {
            if (existingUsers[0].email === email) {
                return res.status(400).json({ error: "Email already registered" });
            }
            if (existingUsers[0].username === username) {
                return res.status(400).json({ error: "Username already taken" });
            }
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        const [result] = await db.query(
            "INSERT INTO users (username, email, first_name, last_name, phone_number, password) VALUES (?, ?, ?, ?, ?, ?)",
            [username, email, firstName, lastName, phoneNumber, hashedPassword]
        );

        res.status(201).json({
            message: "User registered successfully",
            userId: result.insertId
        });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ error: "Server error during registration" });
    }
});

// Login Route
app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }

        // Find user by email
        const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

        if (users.length === 0) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const user = users[0];

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: "24h" }
        );

        // Return user data (without password)
        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                firstName: user.first_name,
                lastName: user.last_name,
                phoneNumber: user.phone_number,
                createdAt: user.created_at
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Server error during login" });
    }
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ error: "Access token required" });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: "Invalid or expired token" });
        }
        req.user = user;
        next();
    });
};

// Get user profile (protected route)
app.get("/api/auth/profile", authenticateToken, async (req, res) => {
    try {
        const [users] = await db.query(
            "SELECT id, username, email, first_name, last_name, phone_number, created_at FROM users WHERE id = ?",
            [req.user.userId]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json({
            user: {
                id: users[0].id,
                username: users[0].username,
                email: users[0].email,
                firstName: users[0].first_name,
                lastName: users[0].last_name,
                phoneNumber: users[0].phone_number,
                createdAt: users[0].created_at
            }
        });
    } catch (error) {
        console.error("Profile fetch error:", error);
        res.status(500).json({ error: "Server error fetching profile" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));
