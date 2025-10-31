import { model, Schema } from "mongoose";
import { IChat } from "../../../utils/common/interface";

 const chatSchema = new Schema<IChat>({
    user:[{type:Schema.Types.ObjectId,ref:"User"}],
    messages:[{type:Schema.Types.ObjectId,ref:"Message"}],
},{timestamps:true})

export  const Chat = model<IChat>("Chat",chatSchema)
