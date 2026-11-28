import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middlewares/auth.js';
import * as auth from '../controllers/authController.js';
import * as users from '../controllers/userController.js';
import * as posts from '../controllers/postController.js';

const router = Router();

// Envolve handlers async para mandar erros ao middleware de erro
const h = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const todo = (feature) => (req, res) =>
  res.status(501).json({ message: `🚧 ${feature} ainda está sendo polido.` });

// Auth
router.post('/auth/register', h(auth.register));
router.post('/auth/login', h(auth.login));
router.get('/auth/me', requireAuth, h(auth.me));

// Usuários / perfil
router.get('/users/recommendations', requireAuth, h(users.recommendations));
router.get('/users/:id', h(users.getProfile));
router.put('/users/me', requireAuth, h(users.updateProfile));
router.post('/users/:id/follow', requireAuth, h(users.follow));
router.delete('/users/:id/follow', requireAuth, h(users.unfollow));

// Feed / posts
router.get('/posts', h(posts.listFeed));
router.post('/posts', requireAuth, h(posts.createPost));
router.post('/posts/:id/like', requireAuth, h(posts.toggleLike));
router.post('/posts/:id/react', requireAuth, h(posts.react));
router.get('/posts/:id/comments', h(posts.listComments));
router.post('/posts/:id/comments', requireAuth, h(posts.addComment));

// Esqueletos (a implementar)
router.get('/chats', requireAuth, todo('Chat privado'));
router.post('/chats/:userId/messages', requireAuth, todo('Chat privado'));
router.get('/groups', todo('Grupos e comunidades'));
router.post('/groups', requireAuth, todo('Grupos e comunidades'));
router.post('/groups/:id/join', requireAuth, todo('Grupos e comunidades'));
router.get('/admin/reports', requireAuth, requireAdmin, todo('Painel admin'));
router.post('/admin/users/:id/ban', requireAuth, requireAdmin, todo('Painel admin'));

export default router;
