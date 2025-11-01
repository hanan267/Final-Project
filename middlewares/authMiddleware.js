const jwt = require('jsonwebtoken');
const { StatusCodes } = require('http-status-codes');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Authentication invalid" });
    }

    const token = authHeader.split(' ')[1];
    try {
        const payload = jwt.verify(token, 'your_jwt_secret'); // replace with your secret
        req.user = { userid: payload.userid, email: payload.email };
        next();
    } catch (error) {
        return res.status(StatusCodes.UNAUTHORIZED).json({ msg: "Invalid token" });
    }
};

module.exports = authMiddleware;
