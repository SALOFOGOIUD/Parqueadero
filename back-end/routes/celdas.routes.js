const express = require("express");
const router = express.Router();

const AutosCeldas = require("../Models/AutosCeldas");

// Crear celda
router.post("/", async (req, res) => {
  try {
    const celda = new AutosCeldas(req.body);
    await celda.save();
    res.status(201).json({ message: "Celda creada correctamente", celda });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Listar todas las celdas
router.get("/", async (req, res) => {
  try {
    const celdas = await AutosCeldas.find();
    res.json(celdas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Listar celdas disponibles
router.get("/disponibles", async (req, res) => {
  try {
    const celdas = await AutosCeldas.find({ estado: "Disponible" });
    res.json(celdas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener celda por ID
router.get("/:id", async (req, res) => {
  try {
    const celda = await AutosCeldas.findById(req.params.id);
    if (!celda) return res.status(404).json({ message: "Celda no encontrada" });
    res.json(celda);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Actualizar estado de una celda (Disponible / Ocupada / FueraServicio)
router.put("/:id/estado", async (req, res) => {
  const { estado } = req.body;

  try {
    const celda = await AutosCeldas.findByIdAndUpdate(
      req.params.id,
      { estado },
      { new: true }
    );

    if (!celda) return res.status(404).json({ message: "Celda no encontrada" });

    res.json({ message: "Estado actualizado correctamente", celda });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Actualizar datos de una celda
router.put("/:id", async (req, res) => {
  try {
    const celda = await AutosCeldas.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!celda) return res.status(404).json({ message: "Celda no encontrada" });

    res.json({ message: "Celda actualizada correctamente", celda });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Eliminar celda
router.delete("/:id", async (req, res) => {
  try {
    const celda = await AutosCeldas.findByIdAndDelete(req.params.id);
    if (!celda) return res.status(404).json({ message: "Celda no encontrada" });

    res.json({ message: "Celda eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;