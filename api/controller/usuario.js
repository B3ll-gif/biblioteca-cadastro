const UsuarioModel = require('../model/usuario');

module.exports = {
    cadastrar: async (req, res) => {
        const { nome, tipo, email, telefone } = req.body;

        // Validação simples
        if (!nome || !tipo || !email || !telefone) {
            return res.status(400).json({ erro: "Preencha todos os campos!" });
        }

        try {
            const resultado = await UsuarioModel.salvarUsuario(req.body);
            res.status(201).json(resultado);
        } catch (error) {
            console.error("Erro no controller:", error);
            res.status(500).json({ erro: "Erro ao cadastrar o usuário." });
        }
    }
};
