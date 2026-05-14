import express from 'express';
import { protect } from '../../middleware/protectAuth.js';
import * as userController from './user.controller.js';

const router = express.Router();

router.use(protect);

router.get('/', userController.getUsers);
router.get('/:id', userController.getUserById);

export default router;
