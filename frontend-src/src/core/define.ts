/**
 * Define a custom element once. A second load of the module (another
 * `?v=` after an update, without a page reload) must not fail.
 */
export function define(name: string, element: CustomElementConstructor): void {
  if (!customElements.get(name)) customElements.define(name, element);
}
