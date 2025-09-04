import status from 'statuses'
import conexao from '../config/conexao.js'

const Livros = conexao.Schema({
    titulo: {type:String, required:true},
    autor: {type:String, required:true},
    ano: {type:Number, required:true},
    categoria: {type: conexao.Schema.Types.ObjectId, ref: 'Categoria', required: true},
    editora: {type:String, required:true},
    paginas: {type:Number, required:true},
    status: {type:String, enum: ['disponível', 'emprestado'], default: 'disponível'}
})

export default conexao.model('Livros',Livros)