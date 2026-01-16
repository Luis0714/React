import "./App.css";

import { Router } from "./components/Router.jsx";
import { Route } from "./components/Route.jsx";

import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";

const routes = [{ path: "/search/:query", component: SearchPage }];

function App() {
  return (
    <main>
      <Router routes={routes}>
        <Route path="/" component={HomePage} exact />
        <Route path="/about" component={AboutPage} />
      </Router>
    </main>
  );
}

export default App;
