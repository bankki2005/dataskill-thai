import { NextRequest } from 'next/server';
import { courses } from '@/data/courses';
import { coursesQuerySchema } from '@/lib/validators';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryQuery = searchParams.get('category') || undefined;

    // Validate using Zod schema
    const parsed = coursesQuerySchema.safeParse({ category: categoryQuery });
    if (!parsed.success) {
      return Response.json(
        {
          success: false,
          data: null,
          message: 'Validation Error',
          error: 'Invalid query parameter: category must be one of [sql, python, excel, powerbi]'
        },
        { status: 400 }
      );
    }

    const { category } = parsed.data;

    let filteredCourses = courses;
    if (category) {
      filteredCourses = courses.filter((c) => c.category === category);
    }

    return Response.json({
      success: true,
      data: filteredCourses,
      message: 'Successfully fetched courses',
      error: null
    });
  } catch (err: any) {
    console.error('Runtime error in GET /api/courses:', err);
    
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
