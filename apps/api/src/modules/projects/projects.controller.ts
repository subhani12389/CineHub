import { Response } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

// Helper to log confidential access
async function auditLog(userId: string | undefined, action: string, details?: string) {
  if (!userId) return;
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        details,
      }
    });
  } catch (err) {
    console.error('Audit log error:', err);
  }
}

// Helper to compute project completion score & health
function computeProjectCompletion(project: any) {
  const storyScore = project.synopsis ? 100 : 30;
  const castScore = project.castBlueprint && project.castBlueprint.length > 0
    ? Math.round((project.castBlueprint.filter((c: any) => c.status === 'CONFIRMED' || c.status === 'SELECTED').length / project.castBlueprint.length) * 100)
    : 0;
  const crewScore = project.crewBlueprint && project.crewBlueprint.length > 0
    ? Math.round((project.crewBlueprint.filter((c: any) => c.status === 'CONFIRMED' || c.status === 'SELECTED').length / project.crewBlueprint.length) * 100)
    : 0;
  const locationsScore = project.locationPlan && project.locationPlan.length > 0
    ? Math.round((project.locationPlan.filter((l: any) => l.status === 'BOOKED' || l.status === 'PERMITTED').length / project.locationPlan.length) * 100)
    : 0;
  const equipmentScore = project.equipmentPlan && project.equipmentPlan.length > 0
    ? Math.round((project.equipmentPlan.filter((e: any) => e.status === 'ACQUIRED' || e.status === 'RESERVED').length / project.equipmentPlan.length) * 100)
    : 0;
  const budgetScore = project.budgetItems && project.budgetItems.length > 0 ? 80 : 20;
  const scheduleScore = project.scheduleTasks && project.scheduleTasks.length > 0
    ? Math.round((project.scheduleTasks.filter((s: any) => s.status === 'COMPLETED').length / project.scheduleTasks.length) * 100)
    : 0;

  const total = Math.round((storyScore + castScore + crewScore + locationsScore + equipmentScore + budgetScore + scheduleScore) / 7);

  return {
    completionScore: {
      story: storyScore,
      cast: castScore,
      crew: crewScore,
      locations: locationsScore,
      equipment: equipmentScore,
      budget: budgetScore,
      schedule: scheduleScore,
      total
    },
    projectHealth: {
      story: storyScore >= 80 ? 'GREEN' : storyScore >= 50 ? 'YELLOW' : 'RED',
      cast: castScore >= 80 ? 'GREEN' : castScore >= 50 ? 'YELLOW' : 'RED',
      crew: crewScore >= 80 ? 'GREEN' : crewScore >= 50 ? 'YELLOW' : 'RED',
      locations: locationsScore >= 80 ? 'GREEN' : locationsScore >= 50 ? 'YELLOW' : 'RED',
      equipment: equipmentScore >= 80 ? 'GREEN' : equipmentScore >= 50 ? 'YELLOW' : 'RED',
      budget: budgetScore >= 70 ? 'GREEN' : budgetScore >= 40 ? 'YELLOW' : 'RED',
      schedule: scheduleScore >= 80 ? 'GREEN' : scheduleScore >= 40 ? 'YELLOW' : 'RED',
    }
  };
}

export const getProjects = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const projects = await prisma.project.findMany({
      where: {
        OR: [
          { privacy: 'PUBLIC' },
          { ownerId: userId },
          { members: { some: { userId } } }
        ]
      },
      include: {
        owner: { include: { profile: true } },
        castBlueprint: true,
        crewBlueprint: true,
        equipmentPlan: true,
        locationPlan: true,
        budgetItems: true,
        scheduleTasks: true,
        members: { include: { user: { include: { profile: true } } } }
      },
      orderBy: { createdAt: 'desc' }
    });

    const formatted = projects.map((p: any) => {
      const completion = computeProjectCompletion(p);
      return {
        ...p,
        ...completion
      };
    });

    return res.json({ success: true, projects: formatted, data: formatted });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProjectById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        owner: { include: { profile: true } },
        castBlueprint: true,
        crewBlueprint: true,
        equipmentPlan: true,
        locationPlan: true,
        budgetItems: true,
        scheduleTasks: true,
        members: { include: { user: { include: { profile: true } } } }
      }
    });

    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });

    // Privacy check for confidential projects
    if (project.privacy === 'PRIVATE' && project.ownerId !== userId && !project.members.some((m: any) => m.userId === userId)) {
      await auditLog(userId, 'UNAUTHORIZED_CONFIDENTIAL_ACCESS', `Attempted view of project ${id}`);
      return res.status(403).json({ success: false, message: 'Confidential project access restricted' });
    }

    if (project.privacy === 'PRIVATE') {
      await auditLog(userId, 'CONFIDENTIAL_PROJECT_VIEW', `Viewed confidential project ${id}`);
    }

    const completion = computeProjectCompletion(project);

    return res.json({
      success: true,
      project: {
        ...project,
        ...completion
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const {
      title, logline, synopsis, genre, language, industry, format,
      targetAudience, productionScale, productionCompany, privacy, expectedRelease,
      scriptContent
    } = req.body;

    if (!title || !logline || !synopsis || !genre || !language) {
      return res.status(400).json({ success: false, message: 'Missing required project fields' });
    }

    const project = await prisma.project.create({
      data: {
        ownerId: req.user.id,
        title,
        logline,
        synopsis,
        genre,
        language,
        industry: industry || 'Cinema',
        format: format || 'FEATURE_FILM',
        targetAudience,
        productionScale,
        productionCompany,
        privacy: privacy || 'PUBLIC',
        expectedRelease,
        scriptContent,
        members: {
          create: {
            userId: req.user.id,
            role: 'Producer',
            permission: 'OWNER'
          }
        }
      },
      include: {
        castBlueprint: true,
        crewBlueprint: true,
        equipmentPlan: true,
        locationPlan: true,
        budgetItems: true,
        scheduleTasks: true,
        members: true
      }
    });

    if (privacy === 'PRIVATE') {
      await auditLog(req.user.id, 'CREATE_CONFIDENTIAL_PROJECT', `Created private project ${project.id}`);
    }

    const completion = computeProjectCompletion(project);

    return res.status(201).json({
      success: true,
      project: {
        ...project,
        ...completion
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const existing = await prisma.project.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ success: false, message: 'Project not found' });
    if (existing.ownerId !== userId) return res.status(403).json({ success: false, message: 'Forbidden' });

    const updated = await prisma.project.update({
      where: { id },
      data: req.body,
      include: {
        castBlueprint: true,
        crewBlueprint: true,
        equipmentPlan: true,
        locationPlan: true,
        budgetItems: true,
        scheduleTasks: true,
        members: true
      }
    });

    const completion = computeProjectCompletion(updated);

    return res.json({
      success: true,
      project: {
        ...updated,
        ...completion
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Cast Blueprint CRUD
export const addCastBlueprint = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { characterName, description, ageRange, gender, roleType, requirements, budget } = req.body;

    const cast = await prisma.castBlueprint.create({
      data: {
        projectId: id,
        characterName,
        description: description || '',
        ageRange: ageRange || '25-35',
        gender,
        roleType: roleType || 'MAIN',
        requirements: JSON.stringify(requirements || []),
        budget: budget ? parseFloat(budget) : undefined
      }
    });

    return res.status(201).json({ success: true, cast });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Crew Blueprint CRUD
export const addCrewBlueprint = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { role, countRequired, requiredSkills, experienceRequired, budget } = req.body;

    const crew = await prisma.crewBlueprint.create({
      data: {
        projectId: id,
        role,
        countRequired: countRequired || 1,
        requiredSkills: JSON.stringify(requiredSkills || []),
        experienceRequired,
        budget: budget ? parseFloat(budget) : undefined
      }
    });

    return res.status(201).json({ success: true, crew });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Equipment Item CRUD
export const addEquipmentItem = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, category, quantity, rentalOrOwned, estimatedCost, notes } = req.body;

    const item = await prisma.equipmentItem.create({
      data: {
        projectId: id,
        name,
        category: category || 'CAMERA',
        quantity: quantity || 1,
        rentalOrOwned: rentalOrOwned || 'RENT',
        estimatedCost: estimatedCost ? parseFloat(estimatedCost) : 0,
        notes
      }
    });

    return res.status(201).json({ success: true, equipment: item });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Location Plan CRUD
export const addLocationPlan = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, city, state, country, isIndoor, shootingDays, permitRequired, rentalEstimate, travelCost, accommodationCost } = req.body;

    const loc = await prisma.locationPlan.create({
      data: {
        projectId: id,
        name,
        city: city || 'Hyderabad',
        state: state || 'Telangana',
        country: country || 'India',
        isIndoor: isIndoor ?? true,
        shootingDays: shootingDays || 1,
        permitRequired: permitRequired ?? false,
        rentalEstimate: rentalEstimate ? parseFloat(rentalEstimate) : 0,
        travelCost: travelCost ? parseFloat(travelCost) : 0,
        accommodationCost: accommodationCost ? parseFloat(accommodationCost) : 0
      }
    });

    return res.status(201).json({ success: true, location: loc });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Budget Item CRUD
export const addBudgetItem = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { category, description, estimatedCost, actualCost, notes } = req.body;

    const budgetItem = await prisma.budgetItem.create({
      data: {
        projectId: id,
        category,
        description,
        estimatedCost: estimatedCost ? parseFloat(estimatedCost) : 0,
        actualCost: actualCost ? parseFloat(actualCost) : 0,
        notes
      }
    });

    return res.status(201).json({ success: true, budgetItem });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Schedule Task CRUD
export const addScheduleTask = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, category, assigneeName, startDate, endDate, notes } = req.body;

    const task = await prisma.scheduleTask.create({
      data: {
        projectId: id,
        title,
        category: category || 'PRODUCTION',
        assigneeName,
        startDate: new Date(startDate || Date.now()),
        endDate: new Date(endDate || Date.now() + 86400000),
        notes
      }
    });

    return res.status(201).json({ success: true, task });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
