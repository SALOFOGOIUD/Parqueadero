const express = require("express");
const router = express.Router();

const AutosMovimientos = require("../Models/AutosMovimientos");
const AutosVehiculos = require("../Models/AutosVehiculos");
const AutosCeldas = require("../Models/AutosCeldas");
const AutosPagos = require("../Models/AutosPagos");

// Registrar entrada
router.post("/entrada", async (req, res) => {
    console.log("Registrar entrada request body:", req.body);
    try {
        const { placa, idCelda } = req.body;

        // const vehiculo = await AutosVehiculos.findOne({ placa });
        // if (!vehiculo) return res.status(404).json({ message: "Vehículo no registrado" });

        const celda = await AutosCeldas.findById(idCelda);
        if (!celda) return res.status(404).json({ message: "Celda no encontrada" });
        // if (celda.estado !== "Disponible")
        //     return res.status(400).json({ message: "La celda no está disponible" });

        await AutosCeldas.findByIdAndUpdate(idCelda, { estado: "Ocupada" });
        // await AutosVehiculos.findByIdAndUpdate(vehiculo._id, { estado: "Dentro", idCelda });

        const nuevoMovimiento = new AutosMovimientos({
            placa,
            idCelda,
            fechaEntrada: new Date(),
            estado: "Abierto"
        });

        await nuevoMovimiento.save();

        res.status(201).json({
            message: "Entrada registrada correctamente",
            movimiento: nuevoMovimiento
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Registrar salida
router.post("/salida", async (req, res) => {
    console.log("Registrar salida request body:", req.body);
    try {
        const { placa } = req.body;


        // const vehiculo = await AutosVehiculos.findOne({ placa });
        // if (!vehiculo) return res.status(404).json({ message: "Vehículo no registrado" });

        const movimiento = await AutosMovimientos.findOne({
            placa,
            estado: "Abierto"
        });

        if (!movimiento) {
            return res.status(404).json({
                message: "No existe un movimiento activo para esta placa"
            });
        }

        const fechaSalida = new Date();

        await AutosMovimientos.findByIdAndUpdate(movimiento._id, {
            fechaSalida,
            estado: "Cerrado"
        });

        // await AutosVehiculos.findByIdAndUpdate(vehiculo._id, {
        //     estado: "Fuera",
        //     idCelda: null
        // });

        await AutosCeldas.findByIdAndUpdate(movimiento.idCelda, {
            estado: "Disponible"
        });

        res.json({
            message: "Salida registrada correctamente",
            movimiento: {
                placa,
                fechaEntrada: movimiento.fechaEntrada,
                fechaSalida,
                idCelda: movimiento.idCelda
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message});
}
});

// Obtener todos los movimientos
router.get("/", async (req, res) => {
    try {
        const movimientos = await AutosMovimientos.find().sort({ fechaEntrada: -1 });
        res.json(movimientos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Obtener movimientos abiertos
router.get("/abiertos", async (req, res) => {
    try {
        const movimientos = await AutosMovimientos.find({ estado: "Abierto" });
        res.json(movimientos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Obtener movimientos por placa
router.get("/placa/:placa", async (req, res) => {
    try {
        const movimientos = await AutosMovimientos.find({
            placa: req.params.placa
        });
        res.json(movimientos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;