export interface AgentResponse<T> {
  ok: boolean;
  data?: T;
  issues?: string[];
}
