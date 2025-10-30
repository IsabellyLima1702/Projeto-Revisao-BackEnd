/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Inserir livros
 * Versão: 1.0
 ****************************************************/

import * as message from '../../../config/status/status.js'
import {insertSQLStatus} from "../../model/DAO/model_status/postStatus.js";

export const insertStatus = async function (status, contentType) {
    try {
        if (String(contentType).toLocaleLowerCase() === 'application/json') {
            if(
                status.disponivel   == "" || status.disponivel == undefined || status. disponivel == null || status.disponivel.lenght  > 45 ||
                status.emprestado   == "" || status.emprestado == undefined || status.emprestado  == null || status.emprestado.length  > 45 
               ){ 
                return message.ERROR_REQUIRED_FIELDS
               }else{
                   let resultStatus = await insertSQLStatus(status)
       
                   if (resultStatus) {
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