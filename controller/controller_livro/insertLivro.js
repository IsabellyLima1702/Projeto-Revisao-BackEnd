/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Inserir livros
 * Versão: 1.0
 ****************************************************/

import * as message from '../../../config/status/status.js'
import {insertSQLLivro} from "../../model/DAO/model_livro/postLivro.js";

export const insertLivro = async function (livro,contentType) {
    try {
        if (String(contentType).toLocaleLowerCase() === 'application/json') {
            if(
                livro.titlulo           == "" || livro.titlulo         == undefined || livro.titlulo         == null || livro.titlulo.length    > 100 ||
                livro.data_publicacao   == "" || livro.data_publicacao == undefined || livro.data_publicacao == null || livro.data_publicacao         || isNaN(livro.data_publicacao) ||
                livro.quantidade        == "" || livro.quantidade      == undefined || livro.quantidade      == null || livro.quantidade              || isNaN(livro.quantidade)      ||
                livro.isbn              == "" || livro.isbn == undefined || livro.isbn == null || livro.isbn.length                             > 10
               ){ 
                return message.ERROR_REQUIRED_FIELDS
               }else{
                   let resultLivro = await insertSQLLivro(livro)
       
                   if (resultLivro) {
                       return{
                           ...message.SUCCES_CREATED_ITEM,
                           data: resultLivro
                       }
                   }else{
                       return message.ERROR_INTERNAL_SERVER_MODEL
                   }
               }   
        }else{
            return message.ERROR_CONTENT_TYPE
        }

    } catch (error) {
        console.log(error)
        return message.ERROR_INTERNAL_SERVER_CONTROLLER;
    }
}