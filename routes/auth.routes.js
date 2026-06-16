const express = require("express");
const router = express.Router();
const authService = require("../services/auth.service");
const logger = require("../config/logger");

router.post("/google", async (req, res, next) => {
    try {
        const { credential } = req.body;

        logger.info("Intento de inicio de sesión con Google.");

        const user = await authService.verifyGoogleToken(credential);

        req.session.user = user;

        logger.info(`Login exitoso: ${user.email}`);

        res.json({
            success: true,
            message: "Login correcto.",
            user
        });
    } catch (error) {
        logger.warn(`Error durante login con Google: ${error.message}`);
        next(error);
    }
});

router.post("/logout", (req, res) => {
    if (req.session) {
        req.session.destroy((err) => {
            if (err) {
                logger.error("Error al destruir la sesión de usuario.");
                return res.status(500).json({ success: false, message: "No se pudo cerrar la sesión." });
            }
            res.clearCookie("connect.sid");
            res.json({ success: true, message: "Sesión cerrada correctamente." });
        });
    } else {
        res.json({ success: true });
    }
});

module.exports = router;