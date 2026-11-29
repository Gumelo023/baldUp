import { Router } from 'express';
import { requireAuth, optionalAuth, requireAdmin } from '../middlewares/auth.js';
import { uploadImage } from '../middlewares/upload.js';
import * as auth from '../controllers/authController.js';
import * as passwordReset from '../controllers/passwordResetController.js';
import * as users from '../controllers/userController.js';
import * as posts from '../controllers/postController.js';
import * as groups from '../controllers/groupController.js';
import * as chat from '../controllers/chatController.js';
import * as admin from '../controllers/adminController.js';
import * as notifications from '../controllers/notificationController.js';
import { upload } from '../controllers/uploadController.js';
import * as ranking from '../controllers/rankingController.js';

const router = Router();

// Envolve handlers async para mandar erros ao middleware de erro
const h = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Auth
router.post('/auth/register', h(auth.register));
router.post('/auth/login', h(auth.login));
router.get('/auth/me', requireAuth, h(auth.me));

// Esqueci minha senha
router.post('/auth/forgot-password', h(passwordReset.forgotPassword));
router.get('/auth/reset-password', h(passwordReset.checkResetToken));
router.post('/auth/reset-password', h(passwordReset.resetPassword));

// Upload de imagens (avatar, posts, capa de grupo)
router.post('/upload', requireAuth, uploadImage, h(upload));

// Usuários / perfil
router.get('/users', h(users.searchUsers));
router.get('/users/recommendations', requireAuth, h(users.recommendations));
router.put('/users/me', requireAuth, h(users.updateProfile));
router.get('/users/:id', optionalAuth, h(users.getProfile));
router.get('/users/:id/posts', optionalAuth, h(posts.listUserPosts));
router.get('/users/:id/badges', requireAuth, h(ranking.userBadges));
router.post('/users/:id/follow', requireAuth, h(users.follow));
router.delete('/users/:id/follow', requireAuth, h(users.unfollow));

// Ranking da careca mais brilhante
router.get('/ranking', requireAuth, h(ranking.ranking));

// Feed / posts
router.get('/posts', optionalAuth, h(posts.listFeed));
router.post('/posts', requireAuth, h(posts.createPost));
router.delete('/posts/:id', requireAuth, h(posts.deletePost));
router.post('/posts/:id/like', requireAuth, h(posts.toggleLike));
router.post('/posts/:id/react', requireAuth, h(posts.react));
router.get('/posts/:id/comments', h(posts.listComments));
router.post('/posts/:id/comments', requireAuth, h(posts.addComment));
router.delete('/posts/:id/comments/:commentId', requireAuth, h(posts.deleteComment));

// Grupos e comunidades
router.get('/groups', optionalAuth, h(groups.listGroups));
router.post('/groups', requireAuth, h(groups.createGroup));
router.get('/groups/:id', optionalAuth, h(groups.getGroup));
router.delete('/groups/:id', requireAuth, h(groups.deleteGroup));
router.get('/groups/:id/posts', optionalAuth, h(groups.groupPosts));
router.get('/groups/:id/members', h(groups.groupMembers));
router.post('/groups/:id/join', requireAuth, h(groups.joinGroup));
router.delete('/groups/:id/join', requireAuth, h(groups.leaveGroup));

// Chat privado
router.get('/chats', requireAuth, h(chat.listConversations));
router.get('/chats/:userId/messages', requireAuth, h(chat.getMessages));
router.post('/chats/:userId/messages', requireAuth, h(chat.sendMessage));

// Notificações
router.get('/notifications', requireAuth, h(notifications.list));
router.get('/notifications/unread-count', requireAuth, h(notifications.unreadCount));
router.patch('/notifications/read-all', requireAuth, h(notifications.markAllRead));
router.patch('/notifications/:id/read', requireAuth, h(notifications.markRead));

// Denúncias e painel admin
router.post('/reports', requireAuth, h(admin.createReport));
router.get('/admin/stats', requireAuth, requireAdmin, h(admin.stats));
router.get('/admin/reports', requireAuth, requireAdmin, h(admin.listReports));
router.patch('/admin/reports/:id', requireAuth, requireAdmin, h(admin.updateReport));
router.delete('/admin/content/:type/:id', requireAuth, requireAdmin, h(admin.removeTarget));
router.get('/admin/users', requireAuth, requireAdmin, h(admin.listUsers));
router.patch('/admin/users/:id/ban', requireAuth, requireAdmin, h(admin.setBan));
router.patch('/admin/users/:id/role', requireAuth, requireAdmin, h(admin.setRole));

export default router;
