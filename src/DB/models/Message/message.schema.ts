import { model, Schema } from "mongoose";
import { IMessage } from "../../../utils/common/interface";

 const messageSchema = new Schema<IMessage>({
    content:String,
    sender:{type:Schema.Types.ObjectId,ref:"User"},
},{timestamps:true})

export  const Message = model<IMessage>("Message",messageSchema)
