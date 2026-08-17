import { Request, Response } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export const getOpportunities = async (req: Request, res: Response) => {
  try {
    const { role, location, genre, language, experienceLevel } = req.query;

    const whereClause: any = { isOpen: true };

    if (role && role !== 'ALL') {
      whereClause.roleRequired = { contains: String(role) };
    }
    if (location && location !== 'ALL') {
      whereClause.location = { contains: String(location) };
    }
    if (genre && genre !== 'ALL') {
      whereClause.genre = { contains: String(genre) };
    }
    if (language && language !== 'ALL') {
      whereClause.language = { contains: String(language) };
    }

    const opportunities = await prisma.opportunity.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      include: {
        owner: {
          select: {
            profile: {
              select: {
                fullName: true,
                avatarUrl: true
              }
            }
          }
        },
        project: {
          select: {
            title: true
          }
        },
        _count: {
          select: { applications: true }
        }
      }
    });

    const formatted = opportunities.map((op: any) => ({
      id: op.id,
      title: op.title,
      projectId: op.projectId,
      projectTitle: op.project?.title || 'Standalone Project',
      ownerId: op.ownerId,
      ownerName: op.owner.profile?.fullName || 'Producer',
      ownerAvatar: op.owner.profile?.avatarUrl,
      roleRequired: op.roleRequired,
      countRequired: op.countRequired,
      description: op.description,
      responsibilities: op.responsibilities,
      requiredSkills: JSON.parse(op.requiredSkills || '[]'),
      experienceLevel: op.experienceLevel,
      genre: op.genre,
      language: op.language,
      location: op.location,
      willingToWorkLocations: JSON.parse(op.willingToWorkLocations || '[]'),
      startDate: op.startDate?.toISOString(),
      budgetMin: op.budgetMin,
      budgetMax: op.budgetMax,
      currency: op.currency,
      deadline: op.deadline?.toISOString(),
      isOpen: op.isOpen,
      applicationsCount: op._count.applications,
      createdAt: op.createdAt.toISOString()
    }));

    return res.json({ success: true, opportunities: formatted, data: formatted });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createOpportunity = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const {
      title, projectId, roleRequired, countRequired, description, responsibilities,
      requiredSkills, experienceLevel, genre, language, location, willingToWorkLocations,
      budgetMin, budgetMax, currency, deadline
    } = req.body;

    const op = await prisma.opportunity.create({
      data: {
        ownerId: req.user.id,
        title,
        projectId,
        roleRequired,
        countRequired: Number(countRequired || 1),
        description,
        responsibilities,
        requiredSkills: JSON.stringify(requiredSkills || []),
        experienceLevel: experienceLevel || 'Experienced (5+ yrs)',
        genre,
        language,
        location: location || 'Hyderabad',
        willingToWorkLocations: JSON.stringify(willingToWorkLocations || []),
        budgetMin: budgetMin ? Number(budgetMin) : undefined,
        budgetMax: budgetMax ? Number(budgetMax) : undefined,
        currency: currency || 'INR',
        deadline: deadline ? new Date(deadline) : undefined,
        isOpen: true
      }
    });

    return res.status(201).json({ success: true, opportunity: op, data: op });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const searchTalent = async (req: Request, res: Response) => {
  try {
    const { role, location, genre, language, minExp } = req.query;

    const profiles = await prisma.profile.findMany({
      include: {
        user: { select: { id: true, email: true } },
        portfolioItems: true,
        credits: true
      }
    });

    const targetRole = role ? String(role).toLowerCase() : '';
    const targetLoc = location ? String(location).toLowerCase() : '';
    const targetGenre = genre ? String(genre).toLowerCase() : '';
    const targetLang = language ? String(language).toLowerCase() : '';

    const ranked = profiles.map((p: any) => {
      let score = 50; // base score
      const reasons: string[] = [];

      if (targetRole && (p.primaryRole.toLowerCase().includes(targetRole) || (p.secondaryRoles || '').toLowerCase().includes(targetRole))) {
        score += 25;
        reasons.push(`Primary/Secondary Role match: ${p.primaryRole}`);
      }

      if (targetLoc && (p.city.toLowerCase().includes(targetLoc) || (p.willingToWorkIn || '').toLowerCase().includes(targetLoc))) {
        score += 15;
        reasons.push(`Location alignment: ${p.city}`);
      }

      if (targetGenre && (p.genres || '').toLowerCase().includes(targetGenre)) {
        score += 10;
        reasons.push(`Genre experience in ${targetGenre}`);
      }

      if (targetLang && (p.languages || '').toLowerCase().includes(targetLang)) {
        score += 10;
        reasons.push(`Fluent in required language: ${targetLang}`);
      }

      if (p.yearsOfExperience >= 5) {
        score += 5;
        reasons.push(`Verified ${p.yearsOfExperience}+ years cinema experience`);
      }

      const matchScore = Math.min(99, score);

      return {
        profileId: p.id,
        userId: p.userId,
        fullName: p.fullName,
        username: p.username,
        avatarUrl: p.avatarUrl,
        primaryRole: p.primaryRole,
        location: `${p.city}, ${p.state}`,
        yearsOfExperience: p.yearsOfExperience,
        languages: JSON.parse(p.languages || '[]'),
        genres: JSON.parse(p.genres || '[]'),
        skills: p.skills,
        bio: p.bio,
        isVerified: p.isVerified,
        matchScore,
        matchExplanation: `CineHub Match Score ${matchScore}%: ` + (reasons.join(', ') || 'Matches general cinema criteria')
      };
    });

    ranked.sort((a: any, b: any) => b.matchScore - a.matchScore);

    return res.json({ success: true, talent: ranked, data: ranked });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const applyForOpportunity = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const { opportunityId } = req.params;
    const { coverMessage, expectedRemuneration, portfolioFiles } = req.body;

    const existing = await prisma.application.findFirst({
      where: { opportunityId, applicantId: req.user.id }
    });

    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already applied for this opportunity' });
    }

    const application = await prisma.application.create({
      data: {
        opportunityId,
        applicantId: req.user.id,
        coverMessage,
        expectedRemuneration,
        portfolioFiles: JSON.stringify(portfolioFiles || []),
        status: 'APPLIED'
      }
    });

    return res.status(201).json({ success: true, application, data: application });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyApplications = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const applications = await prisma.application.findMany({
      where: { applicantId: req.user.id },
      include: {
        opportunity: true
      },
      orderBy: { createdAt: 'desc' }
    });

    const formatted = applications.map((app: any) => ({
      id: app.id,
      opportunityId: app.opportunityId,
      opportunityTitle: app.opportunity?.title || 'Film Role',
      status: app.status,
      createdAt: app.createdAt.toISOString()
    }));

    return res.json({ success: true, applications: formatted, data: formatted });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getApplicationsForOpportunity = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const { opportunityId } = req.params;

    const applications = await prisma.application.findMany({
      where: { opportunityId },
      include: {
        applicant: {
          include: {
            profile: {
              include: {
                portfolioItems: true,
                credits: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({ success: true, applications, data: applications });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateApplicationStatus = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const { applicationId } = req.params;
    const { status } = req.body;

    const updated = await prisma.application.update({
      where: { id: applicationId },
      data: { status }
    });

    return res.json({ success: true, application: updated, data: updated });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
