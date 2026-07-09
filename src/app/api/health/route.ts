import { NextRequest } from 'next/server';
import { apiSuccess, apiError } from '@/lib/api-response';

export async function GET(request: NextRequest) {
  try {
    return apiSuccess(
      {
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: '1.0.0 (EP 1)'
      },
      'Backend API is fully operational'
    );
  } catch (err: any) {
    return apiError(err.message || 'Internal Server Error', 500);
  }
}
