import express from 'express'
import LivrosController from '../controllers/LivrosController.js'
const router = express.Router()
const controller = new LivrosController()

const caminhobase = 'livros/'

router.get('/' + caminhobase + 'add', controller.openAdd)
router.post('/' + caminhobase + 'add', controller.add)
router.get('/' + caminhobase + 'lst', controller.list)
router.post('/' + caminhobase + 'lst', controller.find)
router.get('/' + caminhobase + 'del/:id', controller.del)
router.get('/' + caminhobase + 'edt/:id', controller.openEdt)
router.post('/' + caminhobase + 'edt/:id', controller.edt)
export default router