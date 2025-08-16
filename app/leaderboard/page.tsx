import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "../components/navbar/navbar";

export default async function Leaderboard() {
    const { isAuthenticated } = getKindeServerSession();
    
    if (!await isAuthenticated()) {
        redirect("/login");
    }

    return (
        <div>
            <Navbar />
            <div className='flex flex-col items-center justify-center h-screen'>
                <h1 className='text-4xl font-bold'>Leaderboard Coming Soon...</h1>
            </div>
        </div>
    )
}