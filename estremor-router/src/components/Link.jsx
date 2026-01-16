import { navegateTo } from "../common/utils";

export function Link({ target, to, ...props }) {
  const handleClick = (event) => {
    if (isNavigationWithSpa(event)) {
      event.preventDefault();
      navegateTo(to);
    }
  };

  function isNavigationWithSpa(event) {
    const isMainEvent = event.button === 0;
    const isModifiedEvent =
      event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;
    const isTargetSelf = !target || target === "_self";
    return isMainEvent && isTargetSelf && !isModifiedEvent;
  }

  return (
    <>
      <a href={to} onClick={handleClick} {...props} target={target}>
        {props.children}
      </a>
    </>
  );
}
