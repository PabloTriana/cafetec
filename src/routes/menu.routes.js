import { Router } from "express";
import { createMenu, getMenuCatalog, getMenu, updateMenu, deletedMenu } from '../controllers/menu.controller.js'
import { upload } from '../middlewares/upload.js'

const router = Router();

router.post('', upload.single('imagen'), createMenu);
router.get('', getMenuCatalog);
router.get('/:id', getMenu);
router.patch('/:id', upload.single('imagen'), updateMenu);
router.delete('/:id', deletedMenu);

export default router;