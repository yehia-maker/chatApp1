import { DbRepository } from "../../db.repository";
import { IChat } from "../../../utils/common/interface";
import { Chat } from "./chat.schema";
export class ChatRepository extends DbRepository<IChat>{
    constructor(){
        super(Chat)
    }
}