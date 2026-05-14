import User from './user.model.js';


export const findUserById = async (id) => {
    return User.findById(id).select('-password');
};

export const getAllUsers = async () => {
    return User.find({}, '-password');
};
