export interface Frame {
  time: string;
  head: string;
  body: string;
  signal?: boolean;
  badge?: string;
  bad?: boolean;
}

export interface WaitlistPayload {
  email: string;
  source?: string;
}
