import { NextRequest, NextResponse } from 'next/server';
import { DEMO_CANDIDATES } from '@/lib/seed-data';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const query = searchParams.get('query') || '';
    const city = searchParams.get('city') || '';
    const isVerified = searchParams.get('is_verified') === 'true';
    const availabilityFilter = searchParams.get('availability_status')?.split(',') || [];
    const sortBy = searchParams.get('sort_by') || 'profile_score';
    const sortOrder = searchParams.get('sort_order') || 'desc';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const perPage = parseInt(searchParams.get('per_page') || '12', 10);

    let results = [...DEMO_CANDIDATES];

    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (c) =>
          c.full_name.toLowerCase().includes(q) ||
          c.professional_title.toLowerCase().includes(q) ||
          c.skills.some((s) => s.toLowerCase().includes(q)) ||
          c.specializations.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (city) {
      results = results.filter((c) => c.city.toLowerCase() === city.toLowerCase());
    }

    if (isVerified) {
      results = results.filter((c) => c.verification_status === 'verified');
    }

    if (availabilityFilter.length > 0) {
      results = results.filter((c) => availabilityFilter.includes(c.availability_status));
    }

    results.sort((a, b) => {
      const mul = sortOrder === 'asc' ? 1 : -1;
      if (sortBy === 'profile_score') return (a.profile_score - b.profile_score) * mul;
      if (sortBy === 'profile_views') return (a.profile_views - b.profile_views) * mul;
      if (sortBy === 'experience') return (a.years_experience - b.years_experience) * mul;
      return 0;
    });

    const total = results.length;
    const start = (page - 1) * perPage;
    const paginated = results.slice(start, start + perPage);

    return NextResponse.json({
      success: true,
      data: paginated,
      total,
      page,
      per_page: perPage,
      total_pages: Math.ceil(total / perPage),
    });
  } catch (error) {
    console.error('Candidates API error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch candidates' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    return NextResponse.json({
      success: true,
      data: { id: `c_${Date.now()}`, ...body, created_at: new Date().toISOString() },
      message: 'Profile created successfully',
    });
  } catch (error) {
    console.error('Create candidate error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create profile' }, { status: 500 });
  }
}
