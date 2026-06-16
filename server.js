require("dotenv").config();
const express = require("express");
const session = require("express-session");
const path = require("path");

const viewRoutes = require("./routes/view.routes");
const authRoutes = require("./routes/auth.routes");
const errorHandler = require("./middlewares/error.middleware");
const logger = require("./config/logger");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
    session({
        secret: process.env.SESSION_SECRET || "clave_secreta_por_defecto",
        resave: false,
        saveUninitialized: false,
        cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
    })
);

app.use("/", viewRoutes);
app.use("/api/auth", authRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
    logger.info(`Servidor corriendo correctamente en http://localhost:${PORT}`);
});