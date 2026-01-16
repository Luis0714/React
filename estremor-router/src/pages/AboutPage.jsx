import { Link } from "../components/Link.jsx";

export default function AboutPage() {
  return (
    <>
      <h2>About Page</h2>
      <div>
        <img src="https://yt3.ggpht.com/AxU7ff46i32erNOLhVK-MApST3RbWIMFpLat9YhwfOcD6YEdwEVuTRX8tEK4KzeroiFy2RonX-8=s108-c-k-c0x00ffffff-no-rj" alt="Logo de estremor dev" />
        <p>This is the about page of the Estremor Router application.</p>
      </div>
      <Link to="/">Ir a inicio</Link>
    </>
  );
}
