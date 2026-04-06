import { prisma } from "../lib/prisma.js"

export const createNote = (data: {
    title: string
    content: string
    userId: string
}) => {
    return prisma.note.create({
        data,
    })
}

export const getAllNotes = (params: {
    userId?: string
    search?: string
}) => {
    const { userId, search } = params

    return prisma.note.findMany({
        where: {
            userId,
            ...(search && {
                title: {
                    contains: search,
                    mode: "insensitive",
                },
            }),
        },
        orderBy: {
            createdAt: "desc",
        },
    })
}

export const getNoteById = (id: string) => {
    return prisma.note.findUnique({
        where: { id },
    })
}

export const updateNote = (
    id: string,
    data: { title?: string; content?: string }
) => {
    return prisma.note.update({
        where: { id },
        data,
    })
}

export const deleteNote = (id: string) => {
    return prisma.note.delete({
        where: { id },
    })
}