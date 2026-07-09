import { NextResponse } from 'next/server';
import { ApiResponse } from '@/types';

export function apiResponse<T>({
  success,
  data,
  message,
  error,
  status = 200
}: ApiResponse<T> & { status?: number }) {
  return NextResponse.json(
    {
      success,
      data,
      message,
      error
    },
    { status }
  );
}

export function apiSuccess<T>(data: T, message?: string, status: number = 200) {
  return apiResponse<T>({
    success: true,
    data,
    message,
    status
  });
}

export function apiError(error: string, status: number = 400, message?: string) {
  return apiResponse({
    success: false,
    error,
    message,
    status
  });
}
