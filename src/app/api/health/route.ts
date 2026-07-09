import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const uptime = typeof process.uptime === 'function' ? process.uptime() : 0;
    
    return Response.json({
      success: true,
      data: {
        status: 'healthy',
        uptime,
        timestamp: new Date().toISOString(),
        version: '1.0.0 (EP 1.5)'
      },
      message: 'Backend API is fully operational',
      error: null
    });
  } catch (err: any) {
    console.error('Runtime error in GET /api/health:', err);
    
    return Response.json(
      {
        success: false,
        data: null,
        message: 'Internal Server Error',
        error: err.message || String(err)
      },
      { status: 500 }
    );
  }
}
