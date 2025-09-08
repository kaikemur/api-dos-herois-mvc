import dados from "../models/dados.js";
const {viloes} = dados;

const getALLViloes = (req, res) => {
    let resultado = viloes;

    res.status(200).json ({
        total:resultado.length,
        data:resultado
    })
}

export {getALLViloes};