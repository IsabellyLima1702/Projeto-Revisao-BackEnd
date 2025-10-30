/*****************************************************
 * Autor: Isabelly Lima
 * Data: 30/10/2025
 * Objetivo: Atualizar livros
 * Versão: 1.0
 ****************************************************/

import {PrismaClient} from '@prisma/client'
const prisma = new PrismaClient()


export const updateLivros = async function(livros){
    try {
        let sql = ` update tbl_livros set
            titulo             = '${livros.titulo}',
            data_publicacao    = '${livros.data_publicacao}',
            quantidade         = '${livros_quantidade}',
            ibsn               = '${livros.ibsn}'
               
            where id = '${livros.id}'
        `
        let resultLivro = await prisma.$executeRawUnsafe(sql)

        if(resultLivro){
            return true
        }else{
            return false
        }


    } catch (error) {
        console.log(error)
        return false;
    }
}