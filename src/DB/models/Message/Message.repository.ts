import { DbRepository } from "../../db.repository";
import { IMessage } from "../../../utils/common/interface";
import { Message } from "./message.schema";

export class MessageRepository extends DbRepository<IMessage>{
    constructor(){
        super(Message)
    }
}