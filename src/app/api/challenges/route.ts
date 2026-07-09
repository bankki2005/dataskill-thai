import { NextRequest } from 'next/server';
import { sqlChallenges } from '@/data/sqlChallenges';
import { apiSuccess, apiError } from '@/lib/api-response';
import { challengesQuerySchema } from '@/lib/validators';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const levelQuery = searchParams.get('level') || undefined;

    // Validate using Zod schema
    const parsed = challengesQuerySchema.safeParse({ level: levelQuery });
    if (!parsed.success) {
      return apiError('Invalid query parameter: level must be an integer between 1 and 5', 400);
    }

    const { level } = parsed.data;

    let filteredChallenges = sqlChallenges;
    if (level !== undefined) {
      filteredChallenges = sqlChallenges.filter((c) => c.level === level);
    }

    return apiSuccess(filteredChallenges, 'Successfully fetched SQL challenges');
  } catch (err: any) {
    return apiError(err.message || 'Internal Server Error', 500);
  }
}
