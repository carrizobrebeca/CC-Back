const { User} = require("../db");

const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

const postUser = async (userName, password) => {
  

    const usuarioExistente = await User.findOne({ where: { userName } });
    if (usuarioExistente) {
      return res
        .status(400)
        .json({ error: "Ya existe un usuario con ese nombre." });
    }

    return await User.create({
     userName,
      password,
    });

};

module.exports = postUser;