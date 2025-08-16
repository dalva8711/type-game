import {RegisterLink, LoginLink} from "@kinde-oss/kinde-auth-nextjs/components";
import { Button } from "../components/ui/button";

export default function Login() {
    return (
        <main className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-4xl font-bold">Welcome To Typedle</h1>
            <div className="flex gap-4 mt-4">
                <Button asChild>
                    <LoginLink>Login</LoginLink>
                </Button>
                <Button asChild>
                    <RegisterLink>Register</RegisterLink>
                </Button>
            </div>
            <p className="text-lg mt-4">
                Free to play, just sign up and start typing!
            </p>
        </main>
    )
}