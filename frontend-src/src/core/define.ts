/**
 * Defines a custom element once: a second load of the module (another `?v=`
 * after an update, without a page reload) must not fail.
 *
 * Spec: ARC-08.
 */
export function define(name: string, element: CustomElementConstructor): void {
  if (!customElements.get(name)) customElements.define(name, element);
}
