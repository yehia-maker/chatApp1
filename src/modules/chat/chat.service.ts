import { Request, Response } from "express"
import { ChatRepository } from "../../DB/models/Chat/chat.repository"

class chatService {
    private chatRepo = new ChatRepository()
    getChat = async (req: Request, res: Response) => {
        const { userid } = req.params
        const userLoginId = req.user._id
        const chat = await this.chatRepo.exist({ users: { $all: { userid, userLoginId } } }, {}, {
            populate: { path: "messages" }
        })
        return res.json({ message: "done", data: chat })
    }

}

export default new chatService()
