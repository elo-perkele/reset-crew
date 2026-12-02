import { LitElement, css, html } from "lit";

/**
 * Compact streak chip you can drop into a wiki, Notion embed, or any page:
 * `<streak-badge user="maya" days="6"></streak-badge>`
 */
export class StreakBadge extends LitElement {
  static properties = {
    user: { type: String },
    days: { type: Number },
  };

  static styles = css`
    :host {
      display: inline-block;
      font-family: "Source Sans 3", "Segoe UI", sans-serif;
    }

    .badge {
      display: inline-flex;
      align-items: baseline;
      gap: 0.4rem;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      background: #1c1712;
      color: #fff4e6;
      border: 1px solid #3a3128;
      font-size: 0.9rem;
      line-height: 1.3;
    }

    strong {
      font-weight: 650;
    }

    .days {
      color: #e8a54b;
    }
  `;

  declare user: string;
  declare days: number;

  constructor() {
    super();
    this.user = "";
    this.days = 0;
  }

  render() {
    const label = this.days === 1 ? "1 day streak" : `${this.days} day streak`;
    return html`
      <span class="badge">
        <strong>${this.user || "crew"}</strong>
        <span class="days">${label}</span>
      </span>
    `;
  }
}

if (!customElements.get("streak-badge")) {
  customElements.define("streak-badge", StreakBadge);
}

declare global {
  interface HTMLElementTagNameMap {
    "streak-badge": StreakBadge;
  }
}
