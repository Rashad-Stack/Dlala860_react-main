export interface Response<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPage?: number;
  };
}

export interface ErrorResponse {
  success: boolean;
  message: string;
  timestamp?: string;
  path?: string;
  method?: string;
  exception?: string;
}

export type Params = {
  [key: string]: string | number | boolean | undefined;
};
