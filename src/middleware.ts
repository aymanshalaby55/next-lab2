export { auth as middleware } from "@/auth";

export const config = {
  matcher: ["/products/new", "/products/:id/edit"],
};
