export interface ApiResponse<T> {
  isSuccess: boolean;
  value: T | null;
  errors: {
    code: string;
    message: string;
  }[];
}