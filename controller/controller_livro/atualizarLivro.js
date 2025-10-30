/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Atualizar livros
 * Versão: 1.0
 ****************************************************/

import * as message from '../../config/status/status.js'
import {UpdateSQLLivro} from '../../model/DAO/model_livro/putLivro.js'

export const updateLivro = async function (id, livro, contentType) {
    try {

        if (String(contentType).toLocaleLowerCase() == 'application/json') {
            if (
                livro.titlulo           == "" || livro.titlulo         == undefined || livro.titlulo         == null || livro.titlulo.length    > 100 ||
                livro.data_publicacao   == "" || livro.data_publicacao == undefined || livro.data_publicacao == null || livro.data_publicacao         || isNaN(livro.data_publicacao) ||
                livro.quantidade        == "" || livro.quantidade      == undefined || livro.quantidade      == null || livro.quantidade              || isNaN(livro.quantidade)      ||
                livro.isbn              == "" || livro.isbn            == undefined || livro.isbn == null || livro.isbn.length                  > 10
            ) {
                return message.ERROR_REQUIRED_FIELDS
            } else {
                let idGet = id

                if (idGet == undefined || idGet == null || idGet == "" || isNaN(idGet)) {
                    return message.ERROR_REQUIRED_FIELDS
                } else {

                    livro.id = idGet
                    let resultID = await UpdateSQLLivro(livro)

                    if (resultID) {
                        return message.SUCCES_UPDATE_ITEM
                    } else {
                        return message.ERROR_INTERNAL_SERVER_MODEL
                    }
                }
            }
        } else {
            return message.ERROR_CONTENT_TYPE
        }

    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}