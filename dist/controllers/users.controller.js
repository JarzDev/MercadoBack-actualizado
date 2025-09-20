"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = exports.loginUser = exports.newUser = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const users_1 = __importDefault(require("../models/users"));
const bcrypt_handle_1 = require("../utils/bcrypt.handle");
const newUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { user, password, email } = req.body;
        // Validamos si el usuario ya existe en la base de datos
        const searchUser = yield users_1.default.findOne({ where: { user: user } });
        if (searchUser) {
            return res.status(400).json({
                msg: `Ya existe un usuario con el nombre ${user}`
            });
        }
        const hashedPassword = yield (0, bcrypt_handle_1.encrypt)(password);
        try {
            // Guardarmos usuario en la base de datos
            yield users_1.default.create({
                user: user,
                password: hashedPassword,
                email: email
            });
            res.json({
                msg: `Usuario ${user} creado exitosamente!`
            });
        }
        catch (error) {
            res.status(400).json({
                msg: 'Upps ocurrio un error',
                error
            });
        }
    }
    catch (error) {
        res.status(400).json({
            msg: 'Upps ocurrio un error',
            error
        });
    }
});
exports.newUser = newUser;
const loginUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        // Validamos si el usuario existe en la base de datos
        const searchUser = yield users_1.default.findOne({ where: { email: email } });
        if (!searchUser) {
            return res.status(400).json({
                msg: `No existe un usuario con el nombre ${email} en la base datos`
            });
        }
        // Validamos password
        const passwordValid = yield (0, bcrypt_handle_1.verified)(password, searchUser.password);
        if (!passwordValid) {
            return res.status(400).json({
                msg: `Password Incorrecta`
            });
        }
        //  Generamos token
        const token = jsonwebtoken_1.default.sign({
            email: email
        }, process.env.SECRET_KEY || 'pepito123');
        res.json(token);
    }
    catch (error) {
        res.status(400).json({
            msg: 'Upps ocurrio un error',
            error
        });
    }
});
exports.loginUser = loginUser;
const getUserById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const product = yield users_1.default.findByPk(id);
    if (product) {
        res.json(product);
    }
    else {
        res.status(404).json({
            msg: `No existe un producto con el id ${id}`
        });
    }
});
exports.getUserById = getUserById;
