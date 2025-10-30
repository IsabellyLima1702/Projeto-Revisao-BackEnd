/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Deletar livros
 * Versão: 1.0
 ****************************************************/

import * as message from '../../config/status/status.js'
import {DeleteSQLLivro} from '../../model/DAO/model_livro/deleteLivro.js'

export const deleteLivro = async function (id) {
    try {
        let idGet = id
        if (idGet == undefined || idGet == null || idGet == "" || isNaN(idGet)) {
            return message.ERROR_REQUIRED_FIELDS
        
        } else {

            let resultID = await DeleteSQLLivro(idGet)
            if (resultID) {
                return message.SUCCES_DELETED_ITEM
            } else {
                return message.ERROR_INTERNAL_SERVER_MODEL
            }
        }

    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}