import { useState, useEffect } from "react";
import { Children } from "react";
import { match } from "path-to-regexp";

import { NotFoundComponent } from "./NotFoundComponent.jsx";

import { NAVEGATION_EVENTS } from "../common/const.js";

function defineRoutesToUse(routes, children) {
  const routesFromChildren = extractRoutesFromChildren(children);
  return routes.concat(routesFromChildren);
}

function extractRoutesFromChildren(children) {
  const routesFromChildren = Children.toArray(children).filter((child) => {
    return child.type.name === "Route";
  });

  return routesFromChildren.map((route) => {
    return {
      path: route.props.path,
      component: route.props.component,
    };
  });
}

function defineComponentToRender(routes, currentPath) {
  let routeParams = {};

  const route = routes.find((route) => {
    if (route.path === currentPath) return true;
    const matcher = match(route.path, { decode: decodeURIComponent });
    const matched = matcher(currentPath);
    if (!matched) return false;
    routeParams = matched.params ? matched.params : {};
    return true;
  });

  if (route && route.component)
    return { component: route.component, routeParams };

  return null;
}

export function Router({
  routes = [],
  defaultComponent: DefaultComponent = () => <NotFoundComponent />,
  children,
}) {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  useEffect(() => {
    const onNavegation = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener(NAVEGATION_EVENTS.PUSH_STATE, onNavegation);
    window.addEventListener(NAVEGATION_EVENTS.POP_STATE, onNavegation);

    return () => {
      window.removeEventListener(NAVEGATION_EVENTS.PUSH_STATE, onNavegation);
      window.removeEventListener(NAVEGATION_EVENTS.POP_STATE, onNavegation);
    };
  }, []);

  routes = defineRoutesToUse(routes, children);
  const ComponentToRender = defineComponentToRender(routes, currentPath);

  return ComponentToRender ? (
    <ComponentToRender.component routeParams={ComponentToRender?.routeParams} />
  ) : (
    <DefaultComponent routeParams={ComponentToRender?.routeParams} />
  );
}
