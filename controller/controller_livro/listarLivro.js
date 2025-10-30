/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Listar todos os livros
 * Versão: 1.0
 ****************************************************/

import * as message from '../../../config/status/status.js'
import {ListSQLLivro} from "../../model/DAO/model_livro/getAllLivro.js"

export const SelectAllLivro = async function () {
    try {
        let dadosLivro = {}

        let resultLivro = await ListSQLLivro()

        if (resultLivro != false) {
            if (resultLivro.length > 0) {
                dadosLivro.message = message.SUCCES_SEARCH_ITEM
                dadosLivro.items = resultLivro.length
                dadosLivro.type = resultLivro

                return dadosLivro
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