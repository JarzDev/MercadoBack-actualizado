"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = void 0;
const handleError = (res, error, errorRaw) => {
    console.log(errorRaw);
    res.json("500");
    res.send({ error: error });
};
exports.handleError = handleError;
