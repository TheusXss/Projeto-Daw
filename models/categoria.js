import conexao from '../config/conexao.js'

const Categoria = new conexao.Schema({
    nome: {type:String, required:true},
})

export default conexao.model('Categoria', Categoria)