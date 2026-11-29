import multer from 'multer';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.resolve(__dirname, '../../uploads');

// Onde as imagens ficam guardadas:
//  - "disk" (padrão): na pasta backend/uploads. Bom para rodar no seu PC.
//  - "db": dentro do MySQL (tabela uploads). Use online (Render etc.), onde
//    o disco do servidor é apagado a cada deploy/reinício.
export const STORAGE = process.env.UPLOAD_STORAGE === 'db' ? 'db' : 'disk';

export const ALLOWED = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/gif': '.gif', 'image/webp': '.webp' };

export const newFileName = (mimetype) => crypto.randomUUID() + ALLOWED[mimetype];

const storage = STORAGE === 'db'
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: UPLOAD_DIR,
      filename: (req, file, cb) => cb(null, newFileName(file.mimetype)),
    });

export const uploadImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (ALLOWED[file.mimetype]) cb(null, true);
    else cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', 'Só imagens JPG, PNG, GIF ou WEBP.'));
  },
}).single('file');
