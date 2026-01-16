import { Link } from "../components/Link";

export default function HomePage() {
  return (
    <>
      <h2>Home Page</h2>
      <p>Welcome to the Estremor Router application home page.</p>
      <Link to="/about">Ir a sobre nosotros</Link>
    </>
  );
}
