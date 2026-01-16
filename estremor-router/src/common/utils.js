import { NAVEGATION_EVENTS } from "./const.js";

export function navegateTo(page) {
  window.history.pushState({}, "", page);
  const navegationEvent = new Event(NAVEGATION_EVENTS.PUSH_STATE);
  window.dispatchEvent(navegationEvent);
}
