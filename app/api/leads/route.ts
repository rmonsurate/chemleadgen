import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const status = searchParams.get("status")
  const source = searchParams.get("source")
  const companyId = searchParams.get("companyId")
  const search = searchParams.get("search")

  const where: any = {}
  if (status) where.status = status
  if (source) where.source = source
  if (companyId) where.companyId = companyId
  if (search) {
    where.OR = [
      { firstName: { contains: search } },
      { lastName: { contains: search } },
      { email: { contains: search } },
      { title: { contains: search } },
    ]
  }

  const leads = await prisma.lead.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { company: true },
    take: 100,
  })

  return NextResponse.json(leads)
}

export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const lead = await prisma.lead.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        title: body.title,
        seniority: body.seniority,
        department: body.department,
        location: body.location,
        companyId: body.companyId,
        bio: body.bio,
        score: body.score || 0,
        status: body.status || "NEW",
        source: body.source || "MANUAL",
        tags: JSON.stringify(body.tags || []),
      },
      include: { company: true },
    })

    return NextResponse.json(lead, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create lead" },
      { status: 500 }
    )
  }
}
