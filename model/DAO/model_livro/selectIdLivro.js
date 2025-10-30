/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Selecionar livros por ID
 * Versão: 1.0
 ****************************************************/

import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

export const SelectIdSQLLivro = async function (id) {
    try {
        
        let sql = `SELECT * FROM tbl_livros WHERE id = ${id}`
        let result = await prisma.$queryRawUnsafe(sql)

        if (result) {
            if(result){
                return result
            }else{
                return false
            }
        } else {
            return false
        }

    } catch (error) {
        console.log(error)
        return false
    }
}