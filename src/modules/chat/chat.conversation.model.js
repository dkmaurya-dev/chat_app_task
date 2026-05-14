import mongoose from 'mongoose';

const conversationSchema = new mongoose.Schema({
    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    isGroup: {
        type: Boolean,
        default: false,
    },
    name: {
        type: String,
        trim: true,
        default: null,
    },
    lastMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message',
        default: null,
    },
    unreadCounts: {
        type: Map,
        of: Number,
        default: {}, 
    },
}, { timestamps: true });

const Conversation = mongoose.model('Conversation', conversationSchema);
export default Conversation;
