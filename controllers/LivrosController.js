//importar o Model
import Livros from '../models/Livros.js'

export default class LivrosController {
    constructor(caminhoBase = 'livros/') {
        this.caminhoBase = caminhoBase

        this.openAdd = async (req, res) => {
            res.render(caminhoBase + "add")
        }
        this.add = async (req, res) => {
            await Livros.create(req.body)
            res.redirect('/' + caminhoBase + 'add')
        }
        this.list = async (req, res) => {
            const resultado = await Livros.find({}).populate('categoria')
            res.render(caminhoBase + 'lst', { Livros: resultado })
        }
        this.find = async (req, res) => {
            const filtro = req.body.filtro
            const resultado = await Livros.find({ titulo: { $regex: filtro, $options: "i" } }).populate('categoria')
            res.render(caminhoBase + 'lst', { Livros: resultado })
        }
        this.openEdt = async (req, res) => {
            const id = req.params.id
            const livro = await Livros.findById(id)
            res.render(caminhoBase + "edt", { Livros: livro })
        }
        this.edt = async (req, res) => {
            await Livros.findByIdAndUpdate(req.params.id, req.body)
            res.redirect('/' + caminhoBase + 'lst')
        }
        this.del = async (req, res) => {
            await Livros.findByIdAndDelete(req.params.id)
            res.redirect('/' + caminhoBase + 'lst')
        }
    }
}