/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Excluir livros
 * Versão: 1.0
 ****************************************************/

import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

export const DeleteSQLivro = async function (id) {
    try {
        
        let sql = `DELETE FROM tbl_livros WHERE id = ${id}`
        let resultSQLLivro = await prisma.$executeRawUnsafe(sql)
        if(resultSQLLivro){
            return true
        }else{
            return false
        }

    } catch (error) {
        console.log(error)
        return false
        
    }
}