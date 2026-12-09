import withAuth from "next-auth/middleware";

export default withAuth({});

export const config = {
  matcher: [
    "/dashboard",
    "/about",
    "/account/edit",
    "/search/:path*",
    "/tv/:path*",
  ],
};
