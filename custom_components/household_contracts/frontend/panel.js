// Placeholder of the management panel (ARC-07); the built bundle of
// frontend-src/ replaces this file (ARC-08).
class HouseholdContractsPanel extends HTMLElement {
  connectedCallback() {
    this.textContent = "Loading…";
  }
}

if (!customElements.get("household-contracts-panel")) {
  customElements.define("household-contracts-panel", HouseholdContractsPanel);
}
