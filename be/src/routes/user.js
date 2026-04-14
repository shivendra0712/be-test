import express from 'express';

const {Router} = express;
const router = Router();

import user from '../controllers/userController.js';

router.get('/user', user);

export default router;