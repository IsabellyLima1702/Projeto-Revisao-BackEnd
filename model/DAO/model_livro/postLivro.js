/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Inserir livros
 * Versão: 1.0
 ****************************************************/

import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

export const insertSQLLivros = async function (livros) {
    try {
        
        let sql = `INSERT INTO tbl_livros (
        titulo,
        data_publicacao,
        quantidade,
        isbn
        )
        VALUES
        (
        '${livros.titulo}',
        '${livros.data_publicacao}',
        '${livros.quantidade}',
        '${livros.ibsn}'
        )`

        let resultSQLLivro = await prisma.$executeRawUnsafe(sql)

        if(resultSQLLivro){
            let getID = `SELECT * FROM tbl_livros ORDER BY id DESC LIMIT 1`
            let id = await prisma.$queryRawUnsafe(getID)

            return id[0]
        }
        return false

    } catch (error) {
        console.log(error)
        return false
        
    }
}