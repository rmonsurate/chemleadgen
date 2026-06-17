import { PrismaClient } from "@prisma/client"
import { hash } from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await hash("admin123", 12)
  const admin = await prisma.user.upsert({
    where: { email: "admin@chemleadgen.com" },
    update: {},
    create: {
      email: "admin@chemleadgen.com",
      name: "Admin User",
      hashedPassword: adminPassword,
      role: "ADMIN",
    },
  })
  console.log("Created admin user:", admin.email)

  // Create demo companies
  const companies = await Promise.all([
    prisma.company.upsert({
      where: { id: "company-1" },
      update: {},
      create: {
        id: "company-1",
        name: "Pfizer",
        website: "https://www.pfizer.com",
        industry: "Pharmaceuticals",
        size: "10000+",
        location: "New York, NY",
        description: "Global pharmaceutical and biotechnology corporation",
      },
    }),
    prisma.company.upsert({
      where: { id: "company-2" },
      update: {},
      create: {
        id: "company-2",
        name: "Roche",
        website: "https://www.roche.com",
        industry: "Pharmaceuticals",
        size: "10000+",
        location: "Basel, Switzerland",
        description: "Swiss multinational healthcare company",
      },
    }),
    prisma.company.upsert({
      where: { id: "company-3" },
      update: {},
      create: {
        id: "company-3",
        name: "Novartis",
        website: "https://www.novartis.com",
        industry: "Pharmaceuticals",
        size: "10000+",
        location: "Basel, Switzerland",
        description: "Global healthcare company",
      },
    }),
    prisma.company.upsert({
      where: { id: "company-4" },
      update: {},
      create: {
        id: "company-4",
        name: "Merck & Co.",
        website: "https://www.merck.com",
        industry: "Pharmaceuticals",
        size: "10000+",
        location: "Rahway, NJ",
        description: "American multinational pharmaceutical company",
      },
    }),
  ])
  console.log("Created companies:", companies.map((c) => c.name).join(", "))

  // Create demo leads
  const leads = await Promise.all([
    prisma.lead.upsert({
      where: { id: "lead-1" },
      update: {},
      create: {
        id: "lead-1",
        firstName: "Sarah",
        lastName: "Chen",
        email: "sarah.chen@pfizer.com",
        title: "Principal Scientist",
        seniority: "Senior",
        department: "Computational Chemistry",
        location: "New York, NY",
        bio: "Expert in molecular dynamics and drug discovery with 15+ years experience",
        score: 85,
        status: "QUALIFIED",
        source: "PUBMED",
        companyId: "company-1",
        tags: '["generative-ai", "molecular-dynamics", "drug-discovery"]',
      },
    }),
    prisma.lead.upsert({
      where: { id: "lead-2" },
      update: {},
      create: {
        id: "lead-2",
        firstName: "Michael",
        lastName: "Rodriguez",
        email: "m.rodriguez@roche.com",
        title: "Director of Medicinal Chemistry",
        seniority: "Director",
        department: "Medicinal Chemistry",
        location: "Basel, Switzerland",
        bio: "Leading medicinal chemistry team focused on oncology drug discovery",
        score: 92,
        status: "QUALIFIED",
        source: "LINKEDIN",
        companyId: "company-2",
        tags: '["oncology", "medicinal-chemistry", "team-lead"]',
      },
    }),
    prisma.lead.upsert({
      where: { id: "lead-3" },
      update: {},
      create: {
        id: "lead-3",
        firstName: "Emma",
        lastName: "Wilson",
        email: "emma.wilson@novartis.com",
        title: "Research Scientist",
        seniority: "Mid",
        department: "AI Drug Discovery",
        location: "Cambridge, MA",
        bio: "Applying machine learning to de novo molecular design",
        score: 78,
        status: "NEW",
        source: "CONFERENCE",
        companyId: "company-3",
        tags: '["machine-learning", "de-novo-design", "ai"]',
      },
    }),
    prisma.lead.upsert({
      where: { id: "lead-4" },
      update: {},
      create: {
        id: "lead-4",
        firstName: "David",
        lastName: "Park",
        email: "david.park@merck.com",
        title: "VP of Drug Discovery",
        seniority: "VP",
        department: "Research",
        location: "Boston, MA",
        bio: "Overseeing drug discovery pipeline and new technology adoption",
        score: 95,
        status: "CONTACTED",
        source: "PATENT",
        companyId: "company-4",
        tags: '["executive", "pipeline", "technology-adoption"]',
      },
    }),
    prisma.lead.upsert({
      where: { id: "lead-5" },
      update: {},
      create: {
        id: "lead-5",
        firstName: "Lisa",
        lastName: "Thompson",
        email: "lisa.thompson@pfizer.com",
        title: "Computational Chemist",
        seniority: "Mid",
        department: "Computational Chemistry",
        location: "San Diego, CA",
        bio: "Specializing in structure-based drug design and molecular modeling",
        score: 72,
        status: "NEW",
        source: "PUBMED",
        companyId: "company-1",
        tags: '["structure-based-design", "molecular-modeling"]',
      },
    }),
  ])
  console.log("Created leads:", leads.map((l) => `${l.firstName} ${l.lastName}`).join(", "))

  // Create demo publications
  const publications = await Promise.all([
    prisma.publication.upsert({
      where: { id: "pub-1" },
      update: {},
      create: {
        id: "pub-1",
        title: "Generative AI for Molecular Design: A Review",
        authors: '["Chen S", "Wang L", "Brown K"]',
        journal: "Nature Reviews Drug Discovery",
        year: 2024,
        doi: "10.1038/s41573-024-00001-x",
        abstract: "This review discusses recent advances in generative AI for molecular design...",
        url: "https://www.nature.com/articles/s41573-024-00001-x",
        leadId: "lead-1",
      },
    }),
    prisma.publication.upsert({
      where: { id: "pub-2" },
      update: {},
      create: {
        id: "pub-2",
        title: "Deep Learning Approaches for Drug Discovery",
        authors: '["Rodriguez M", "Garcia A", "Smith J"]',
        journal: "Journal of Medicinal Chemistry",
        year: 2023,
        doi: "10.1021/acs.jmedchem.3c00001",
        abstract: "We present novel deep learning architectures for predicting molecular properties...",
        url: "https://pubs.acs.org/doi/10.1021/acs.jmedchem.3c00001",
        leadId: "lead-2",
      },
    }),
  ])
  console.log("Created publications:", publications.map((p) => p.title).join(", "))

  // Create demo campaign
  const campaign = await prisma.campaign.upsert({
    where: { id: "campaign-1" },
    update: {},
    create: {
      id: "campaign-1",
      name: "Q1 AI Drug Discovery Outreach",
      description: "Initial outreach to qualified chemists about our generative AI platform",
      status: "DRAFT",
      ownerId: admin.id,
    },
  })
  console.log("Created campaign:", campaign.name)

  // Add leads to campaign
  await prisma.leadCampaign.upsert({
    where: { id: "lc-1" },
    update: {},
    create: {
      id: "lc-1",
      leadId: "lead-1",
      campaignId: "campaign-1",
      status: "pending",
    },
  })
  await prisma.leadCampaign.upsert({
    where: { id: "lc-2" },
    update: {},
    create: {
      id: "lc-2",
      leadId: "lead-2",
      campaignId: "campaign-1",
      status: "pending",
    },
  })
  console.log("Added leads to campaign")

  console.log("\nSeed completed successfully!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
