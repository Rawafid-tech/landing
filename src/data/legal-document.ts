export type LegalBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  title: string;
  description: string;
  updatedLabel: string;
  /** ISO date of the last change. */
  updated: string;
  intro: string[];
  tocTitle: string;
  sections: LegalSection[];
}

export const p = (text: string): LegalBlock => ({ type: "p", text });
export const ul = (...items: string[]): LegalBlock => ({ type: "ul", items });
