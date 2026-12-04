/**
 * Event delegation. Elements declare what they do with data attributes:
 *   data-action="name"        → handler runs on click
 *   data-input-action="name"  → handler runs on input/change
 * Components register their handlers by name; main.js attaches the listeners once.
 */

const clickHandlers = new Map();
const inputHandlers = new Map();

function register(target, handlers) {
  for (const [name, handler] of Object.entries(handlers)) {
    if (target.has(name)) throw new Error(`Action "${name}" is registered twice`);
    target.set(name, handler);
  }
}

export const registerActions = (handlers) => register(clickHandlers, handlers);
export const registerInputActions = (handlers) => register(inputHandlers, handlers);

export function attachActionListeners(root = document) {
  root.addEventListener('click', (event) => {
    const element = event.target.closest('[data-action]');
    const handler = element && clickHandlers.get(element.dataset.action);
    if (!handler) return;
    if (element.tagName === 'BUTTON' || element.dataset.preventDefault !== undefined) {
      event.preventDefault();
    }
    handler(element, event);
  });

  const onInput = (event) => {
    const element = event.target.closest('[data-input-action]');
    const handler = element && inputHandlers.get(element.dataset.inputAction);
    if (handler) handler(element, event);
  };
  root.addEventListener('input', onInput);
  root.addEventListener('change', onInput);
}
