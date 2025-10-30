/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: sELECIONAR LIVROS POR id
 * Versão: 1.0
 ****************************************************/

import * as message from '../../config/status/status.js'
import {selectSQLIdLivros} from '../../model/DAO/model_livro/selectIdLivro.js'

export const GetIdLivros = async function (id) {
    try {
        let idGet = id
        let dadosLivros = {}
        let livrosArray = []
        if (
            idGet == null || idGet == undefined || idGet == "" || isNaN(idGet)
        ){
            return message.ERROR_REQUIRED_FIELDS
        } else {
        
            let resultIdLivros = await selectSQLIdLivros(id)
            if (resultIdLivros) {
                if (resultIdLivros.length > 0) {
                    dadosLivros.message = message.SUCCES_SEARCH_ITEM.message
                    dadosLivros.status_code = message.SUCCES_SEARCH_ITEM.status_code
                    dadosLivros.livros = resultIdLivros

                   
                    dadosLivros.livros = livrosArray
                    return dadosLivros
                } else {
                    return message.ERROR_NOT_FOUND
                }
            } else {
                return message.ERROR_INTERNAL_SERVER_MODEL
            }
        }
    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}