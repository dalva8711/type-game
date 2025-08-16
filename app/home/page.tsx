import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "../components/navbar/navbar";
import TypingBox from "../components/typingbox/typingbox";

export default async function Home() {
  const { isAuthenticated, getUser } = getKindeServerSession();
  const user = await getUser();
  if (!await isAuthenticated()) {
    redirect("/login");
  }

  // 1. Navbar - Logo, Daily Leaderboard, Profile
  // 2. Typing Test - Timer, Text, Input, Result (Typing Box)

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className='flex py-6 justify-center items-center font-bold'>
          <h1 className="text-xl sm:text-2xl">Welcome, {user?.given_name}</h1>
        </div>

        <TypingBox />
      </main>
    </div>
  );
}
