"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkJwt = void 0;
const jwt_handle_1 = require("../utils/jwt.handle");
const checkJwt = (req, res, next) => {
    try {
        const jwtByUser = req.headers.authorization || '';
        const jwt = jwtByUser.split(' ').pop();
        const itsUser = (0, jwt_handle_1.verifyToken)(`${jwt}`);
        if (!itsUser) {
            res.status(401).send({ message: 'No autorizado' });
        }
        else {
            req.user = itsUser;
            next();
            console.log(itsUser);
            console.log(jwtByUser);
        }
    }
    catch (e) {
        res.status(401).send({ message: 'No autorizado' });
    }
};
exports.checkJwt = checkJwt;
