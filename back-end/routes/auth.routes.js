const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const AutosUsuariosSistema = require("../models/AutosUsuariosSistema"); 

const SECRET_KEY = process.env.SECRET_KEY || "clave_jwt_segura";


function camposRequeridos(obj, campos) {
  return campos.every(campo => obj[campo]);
}

function formatearUsuario(usuario) {
  return {
    id: usuario._id,
    nombre: usuario.nombre,
    correo: usuario.correo,
    rol: usuario.rol,
    estado: usuario.estado
  };
}

router.post("/registro", async (req, res) => {
  const { nombre, correo, clave, rol } = req.body;

  if (!camposRequeridos(req.body, ["nombre", "correo", "clave", "rol"])) {
    return res.status(400).json({ message: "Todos los campos son obligatorios" });
  }

  try {
    const existe = await AutosUsuariosSistema.findOne({ correo });
    if (existe) {
      return res.status(400).json({ message: "El correo ya está registrado" });
    }

    const hashPassword = await bcrypt.hash(clave, 10);

    const nuevoUsuario = new AutosUsuariosSistema({
      nombre,
      correo,
      hashPassword,
      rol,
      estado: "Activo"
    });

    await nuevoUsuario.save();

    res.status(201).json({
      message: "Usuario registrado correctamente",
      usuario: formatearUsuario(nuevoUsuario)
    });

  } catch (error) {
    res.status(500).json({ message: error.message || "Error en el servidor" });
  }
});


router.post("/login", async (req, res) => {
  const { correo, clave } = req.body;

  if (!camposRequeridos(req.body, ["correo", "clave"])) {
    return res.status(400).json({ message: "Correo y clave son obligatorios" });
  }

  try {
    const usuario = await AutosUsuariosSistema.findOne({ correo });
    if (!usuario) {
      return res.status(401).json({ message: "Usuario no encontrado" });
    }

    const claveValida = await bcrypt.compare(clave, usuario.hashPassword);
    if (!claveValida) {
      return res.status(401).json({ message: "Clave incorrecta" });
    }

    const token = jwt.sign(
      {
        id: usuario._id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol
      },
      SECRET_KEY,
      { expiresIn: "12h" }
    );

    res.json({
      message: "Login exitoso",
      token,
      usuario: formatearUsuario(usuario)
    });

  } catch (error) {
    res.status(500).json({ message: error.message || "Error en el servidor" });
  }
});

router.post("/login-simple", async (req, res) => {
  const { correo } = req.body;

  if (!correo) return res.status(400).json({ message: "El correo es obligatorio" });

  try {
    const usuario = await AutosUsuariosSistema.findOne({ correo });

    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const token = jwt.sign(
      { id: usuario._id, correo: usuario.correo, nombre: usuario.nombre },
      SECRET_KEY,
      { expiresIn: "12h" }
    );

    res.json({
      message: "Ingreso exitoso",
      token,
      usuario: formatearUsuario(usuario)
    });

  } catch (error) {
    res.status(500).json({ message: "Error de servidor" });
  }
});

module.exports = router;