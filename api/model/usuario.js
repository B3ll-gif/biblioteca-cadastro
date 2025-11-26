const conectar = require('../database');

module.exports = class UsuarioModel {

    static async salvarUsuario(dados) {

        try {
            const con = await conectar();

            const sql = `
                INSERT INTO usuario (nome, tipouser, email, telefone)
                VALUES (?, ?, ?, ?)
            `;

            const valores = [
                dados.nome,
                dados.tipo,
                dados.email,
                dados.telefone
            ];

            await con.execute(sql, valores);
            await con.end();

            return { mensagem: "Usuário cadastrado com sucesso!" };

        } catch (err) {
            console.error("Erro no Model:", err);
            throw err;
        }
    }
};
