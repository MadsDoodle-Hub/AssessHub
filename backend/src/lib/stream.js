import {StreamChat} from " stream-chat";
import {ENV} from "./env.js";

const apiKey= ENV.STREAM_API_KEY;
const apiSecret= ENV.STREAM_API_SECRET;

if (!apiKey||!apiSecret){
    console.error("STREAM_API_KEY or STREAM_API_SECRET is missing");

}
export const chartClient= StreamChat.getInstance(apiKey,apiSecret);

export const upsertStreamUser=async(userData)=>{
    try {
        await chartClient.upsertUsers(userData)
        console.log("Stream user upserted sucessfully:", userData);
    } catch (error) {
        console.error("Error upserting Stream user", error)
        
    }
}

export const deleteStreamUser=async(userId)=> {
    try {
        await chartClient.deleteUser(userId);
        console.log("Stream user deleted successfully:", userId);
    } catch (error) {
        console.error("Error deleteing the stream user:", error);
    }
};
