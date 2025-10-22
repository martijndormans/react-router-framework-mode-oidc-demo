import type { Route } from "./+types/home";
import { authGuard } from "@/auth/authGuard";

export const clientLoader = ({}: Route.ClientLoaderArgs) => ({
  name: "React Router",
});

const Home = ({ loaderData }: Route.ComponentProps) => (
  <div className="text-center p-4">
    <h1 className="text-2xl">Hello, {loaderData.name}</h1>
    <a
      className="block mt-2 text-blue-500 underline hover:text-blue-600"
      href="https://reactrouter.com/docs"
    >
      React Router Docs
    </a>
  </div>
);
export default authGuard(Home);
