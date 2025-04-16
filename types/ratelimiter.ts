export interface RateLimitRequest {
    identifier: string;
    resource: string;
  }
  
  export interface RateLimitAllowedResponse {
    allowed: true;
    remaining: number;
    limit: number;
    windowSeconds: number;
  }
  
  export interface RateLimitDeniedResponse {
    allowed: false;
    retryAfterSeconds: number;
  }
  
  export type RateLimitResponse =
    | RateLimitAllowedResponse
    | RateLimitDeniedResponse;
  