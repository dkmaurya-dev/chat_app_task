import jwt from 'jsonwebtoken';
import User from '../modules/users/user.model.js';


export const socketAuthMiddleware = async (socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token){

        return next(new Error('Authentication error: Token missing'))
    };

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id).select('-password');
        
        if (!user) {
            return next(new Error('Authentication error: User not found'))
        };

        socket.user = user;
        next();
    } catch (err) {
        console.error('Socket Auth Error:', err.message);
        next(new Error('Authentication error'));
    }
};
