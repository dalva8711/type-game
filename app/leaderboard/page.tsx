import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "../components/navbar/navbar";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import LeaderboardTable from "../components/leaderboard/LeaderboardTable";
import { Score } from "@/lib/types/database.types";

export default async function Leaderboard() {
    const { isAuthenticated } = getKindeServerSession();
    
    if (!await isAuthenticated()) {
        redirect("/login");
    }

    const supabase = createServerSupabaseClient();
    
    const { data: scores, error } = await supabase
        .from('scores')
        .select('*')
        .order('wpm', { ascending: false })
        .limit(100);

    if (error) {
        console.error('Error fetching leaderboard:', error);
        return (
            <div>
                <Navbar />
                <div className='flex flex-col items-center justify-center h-screen'>
                    <h1 className='text-4xl font-bold text-red-500'>Error loading leaderboard</h1>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold text-center mb-8 text-gray-100">
                    Global Leaderboard
                </h1>
                <LeaderboardTable scores={scores as Score[]} />
            </main>
        </div>
    );
}