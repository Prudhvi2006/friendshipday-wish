export enum PageNumber {
  PAGE_1 = 1,
  PAGE_2 = 2,
  PAGE_3 = 3,
  PAGE_4 = 4,
  PAGE_5 = 5,
}

export interface AnswersState {
  q1: string; // Best Friend / Lifetime Friend / Both ❤️
  q2: string; // Movie name
  q3: string; // Funniest joke / moment
  q4: string; // Song to sing
  q5: string; // Unsaid feeling
  q6: string; // Final question: What kind of person am I in your eyes?
}

export interface PromiseState {
  p1: boolean; // Never ignore me
  p2: boolean; // Never let bond fade away
  p3: boolean; // Always treat as elder brother and best friend
  p4: boolean; // Never break promise once made
}

export interface EmailResponsePayload {
  id?: string;
  name: string;
  date: string;
  time: string;
  browser: string;
  device: string;
  location: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  promiseAccepted: boolean;
  signature: string;
}
