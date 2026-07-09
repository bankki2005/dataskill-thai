import { NextRequest } from 'next/server';
import { sqlChallenges } from '@/data/sqlChallenges';
import { challengesQuerySchema } from '@/lib/validators';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const levelQuery = searchParams.get('level') || undefined;

    // Validate using Zod schema
    const parsed = challengesQuerySchema.safeParse({ level: levelQuery });
    if (!parsed.success) {
      return Response.json(
        {
          success: false,
          data: null,
          message: 'Validation Error',
          error: 'Invalid query parameter: level must be an integer between 1 and 5'
        },
        { status: 400 }
      );
    }

    const { level } = parsed.data;

    let filteredChallenges = sqlChallenges;
    if (level !== undefined) {
      filteredChallenges = sqlChallenges.filter((c) => c.level === level);
    }

    return Response.json({
      success: true,
      data: filteredChallenges,
      message: 'Successfully fetched SQL challenges',
      error: null
    });
  } catch (err: any) {
    console.error('Runtime error in GET /api/challenges:', err);
    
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
