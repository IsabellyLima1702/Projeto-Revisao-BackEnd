/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Listar todos os livros
 * Versão: 1.0
 ****************************************************/

import * as message from '../../../config/status/status.js'
import {ListSQLStatus} from "../../model/DAO/model_status/getAllStatus.js"

export const SelectAllStatus = async function () {
    try {
        let dadosStatus = {}

        let resultStatus = await ListSQLStatus()

        if (resultStatus != false) {
            if (resultStatus.length > 0) {
                dadosStatus.message = message.SUCCES_SEARCH_ITEM
                dadosStatus.items = resultStatus.length
                dadosStatus.type = resultStatus

                return dadosStatus
            } else {
                 return message.ERROR_NOT_FOUND
            }
        } else {
             return message.ERROR_INTERNAL_SERVER_MODEL
        }
    } catch (error) {
         return message.ERROR_INTERNAL_SERVER_CONTROLLER 
    }
}