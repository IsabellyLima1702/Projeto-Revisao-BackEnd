/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Listar todos os livros
 * Versão: 1.0
 ****************************************************/

import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

export const ListSQLLivros = async function () {
    try {
        
        let sql = `SELECT * FROM tbl_livros order by id desc`
        let resultLivros = await prisma.$queryRawUnsafe(sql)

        if (resultLivros) {
            return resultLivros
        } else {
            return false
        }

    } catch (error) {
        console.log(error)
        return false
        
    }
}