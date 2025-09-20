"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dbConnect_1 = __importDefault(require("../config/dbConnect"));
const sequelize_1 = require("sequelize");
const usersModel = dbConnect_1.default.define('users', {
    id: {
        type: sequelize_1.DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user: {
        type: sequelize_1.DataTypes.STRING(45),
        allowNull: false,
        unique: true
    },
    email: {
        type: sequelize_1.DataTypes.STRING(45),
        allowNull: false,
        unique: true
    },
    password: {
        type: sequelize_1.DataTypes.STRING(45),
        allowNull: false
    }
}, {
    tableName: 'users',
    timestamps: false
});
exports.default = usersModel;
