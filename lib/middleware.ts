import { withAuth } from "@kinde-oss/kinde-auth-nextjs/middleware";

export const config = {
  matcher: ["/profile/:path*", "/leaderboard/:path*", "/home/:path*"]
};

export default withAuth;