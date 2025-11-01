const dbConnection = require('../DataBase/dbConfig');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { StatusCodes } = require('http-status-codes');

// SIGN-UP
async function register(req, res) {
    const { username, first_name, last_name, email, password } = req.body;
    if (!username || !first_name || !last_name || !email || !password) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: "All fields are required" });
    }

    try {
        const [existing] = await dbConnection.query(
            "SELECT * FROM userTable WHERE username=? OR email=?", 
            [username, email]
        );
        if (existing.length > 0) {
            return res.status(StatusCodes.BAD_REQUEST).json({ msg: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await dbConnection.query(
            "INSERT INTO userTable (username, first_name, last_name, email, password) VALUES (?,?,?,?,?)",
            [username, first_name, last_name, email, hashedPassword]
        );
        res.status(StatusCodes.CREATED).json({ msg: "User registered successfully" });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: error.message });
    }
}

// LOGIN
async function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: "Email and password are required" });
    }

    try {
        const [users] = await dbConnection.query(
            "SELECT * FROM userTable WHERE email=?", [email]
        );
        if (users.length === 0) {
            return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Invalid credentials" });
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Invalid credentials" });
        }

        const token = jwt.sign({ userid: user.userid, email: user.email }, 'your_jwt_secret', { expiresIn: '1d' });
        res.status(StatusCodes.OK).json({ token });
    } catch (error) {
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: error.message });
    }
}

module.exports = { register, login };
