import { Link } from "./Link";

export function NotFoundComponent() {
  return (
    <>
      <h2>404 - Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go to Home Page</Link>
    </>
  );
}
