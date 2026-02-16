import OnBoard from "@/components/on-board";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";



async function OnBoardPage(){
    const us = await currentUser();
    if(!us){
        redirect('/sign-in');
    }
    return <OnBoard/>
}

export default OnBoard;