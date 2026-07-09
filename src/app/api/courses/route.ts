import { NextRequest } from 'next/server';
import { courses } from '@/data/courses';
import { apiSuccess, apiError } from '@/lib/api-response';
import { coursesQuerySchema } from '@/lib/validators';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryQuery = searchParams.get('category') || undefined;

    // Validate using Zod schema
    const parsed = coursesQuerySchema.safeParse({ category: categoryQuery });
    if (!parsed.success) {
      return apiError('Invalid query parameter: category must be one of [sql, python, excel, powerbi]', 400);
    }

    const { category } = parsed.data;

    let filteredCourses = courses;
    if (category) {
      filteredCourses = courses.filter((c) => c.category === category);
    }

    return apiSuccess(filteredCourses, 'Successfully fetched courses');
  } catch (err: any) {
    return apiError(err.message || 'Internal Server Error', 500);
  }
}
