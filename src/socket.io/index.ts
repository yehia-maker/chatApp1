import { Server, Socket } from "socket.io"
import { verifyToken } from "../utils/Token"
import { UserRepository } from "../DB/user.repository"
import { NotFoundException } from "../utils/error"
import { MessageRepository } from "../DB/models/Message/Message.repository"
import { ChatRepository } from "../DB/models/Chat/chat.repository"
import { ObjectId } from "mongoose"

const connectedUsers = new Map<string, string>() // socketId -> userId
const onlineUsers = new Map<string, string>() // userId -> socketId
export const initSocket = async (server: any) => {
    const io = new Server(server, { cors: { origin: "*" } })
    io.use((socket: Socket, next: Function) => {
        try {
            const { authorization } = socket.handshake.auth
            const payload = verifyToken(authorization)
            const userRepo = new UserRepository()
            const user = userRepo.exist({ _id: payload.id })
            if (!user) throw new NotFoundException("user not found ")
            socket.data.user = user
            next()
        }
        catch (error) {
            next(error)
        }
    })
    io.on("connection", async (socket: Socket) => {
        console.log("User connected:", socket.data.user._id);
        const userId = socket.data.user._id.toString()
        connectedUsers.set(socket.id, userId)
        onlineUsers.set(userId, socket.id)

        // Notify all clients that this user is now online
        io.emit('userOnline', { userId })
        socket.on("sendMessage", async (data: { message: string, destId: string }) => {
            const destSocket = connectedUsers.get(data.destId)
            socket.emit("successMessage", data)
            io.to(destSocket).emit('recieveMessage', data)
            const sender = socket.data.user.id
            const messageRepo = new MessageRepository()
            const createdMessage = await messageRepo.create({ content: data.message, sender })
            const chatRepo = new ChatRepository()
            const chat = await chatRepo.exist({ user: { $all: [sender, data.destId] } })
            if (!chat) {
                await chatRepo.create({
                    user: [sender, data.destId],
                    messages: [createdMessage._id] as unknown as ObjectId[]
                })
            }
            else {
                await chatRepo.update({ _id: chat._id }, { $push: { messages: createdMessage._id } })
            }
        })

    })
}