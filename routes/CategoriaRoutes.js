import express from 'express';
import CategoriaController from '../controllers/CategoriaController.js';
const router = express.Router();
const controller = new CategoriaController();

const caminhobase = 'categoria/'

router.get('/' + caminhobase + 'add', controller.openAdd)
router.post('/' + caminhobase + 'add', controller.add)
router.get('/' + caminhobase + 'lst', controller.list)
router.post('/' + caminhobase + 'lst', controller.find)
router.get('/' + caminhobase + 'del/:id', controller.del)
router.get('/' + caminhobase + 'edt/:id', controller.openEdt)
router.post('/' + caminhobase + 'edt/:id', controller.edt)
export default router