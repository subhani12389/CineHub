import { Response } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export const getAdminStats = async (req: AuthRequest, res: Response) => {
  try {
    const [usersCount, postsCount, projectsCount, opportunitiesCount, pendingReports, pendingVerifications] = await Promise.all([
      prisma.user.count(),
      prisma.post.count(),
      prisma.project.count(),
      prisma.opportunity.count(),
      prisma.report.count({ where: { status: 'PENDING' } }),
      prisma.verification.count({ where: { status: 'PENDING' } })
    ]);

    return res.json({
      success: true,
      stats: {
        usersCount,
        postsCount,
        projectsCount,
        opportunitiesCount,
        pendingReports,
        pendingVerifications
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getReports = async (req: AuthRequest, res: Response) => {
  try {
    const reports = await prisma.report.findMany({
      include: {
        reporter: { include: { profile: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({ success: true, reports });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateReportStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // REVIEWED, DISMISSED, ACTIONED

    const report = await prisma.report.update({
      where: { id },
      data: { status }
    });

    return res.json({ success: true, report });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getVerifications = async (req: AuthRequest, res: Response) => {
  try {
    const verifications = await prisma.verification.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return res.json({ success: true, verifications });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const reviewVerification = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, reviewerNotes, badge } = req.body; // APPROVED, REJECTED

    const verification = await prisma.verification.update({
      where: { id },
      data: { status, reviewerNotes }
    });

    if (status === 'APPROVED') {
      await prisma.profile.updateMany({
        where: { userId: verification.userId },
        data: {
          isVerified: true,
          verificationBadge: badge || 'VERIFIED_PROFESSIONAL'
        }
      });
    }

    return res.json({ success: true, verification });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getLocationCostData = async (req: AuthRequest, res: Response) => {
  try {
    const costs = await prisma.locationCostData.findMany({
      orderBy: { city: 'asc' }
    });

    return res.json({ success: true, costs });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addLocationCostData = async (req: AuthRequest, res: Response) => {
  try {
    const { city, state, country, category, itemName, averageDailyCost, confidenceLevel } = req.body;

    const record = await prisma.locationCostData.create({
      data: {
        city,
        state: state || 'Telangana',
        country: country || 'India',
        category,
        itemName,
        averageDailyCost: parseFloat(averageDailyCost),
        confidenceLevel: confidenceLevel || 'MEDIUM',
        verified: true
      }
    });

    return res.status(201).json({ success: true, record });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAuditLogs = async (req: AuthRequest, res: Response) => {
  try {
    const logs = await prisma.auditLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100
    });

    return res.json({ success: true, logs });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
