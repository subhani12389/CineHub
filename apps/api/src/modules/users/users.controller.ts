import { Request, Response } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export const getProfile = async (req: Request, res: Response) => {
  try {
    const { username } = req.params;
    const profile = await prisma.profile.findFirst({
      where: { OR: [{ username }, { userId: username }] },
      include: {
        user: { select: { id: true, email: true, createdAt: true } },
        experiences: true,
        portfolioItems: true,
        credits: true
      }
    });

    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });

    const followersCount = await prisma.follow.count({ where: { followedId: profile.userId } });
    const followingCount = await prisma.follow.count({ where: { followerId: profile.userId } });
    const connectionsCount = await prisma.connection.count({
      where: { OR: [{ senderId: profile.userId }, { receiverId: profile.userId }], status: 'ACCEPTED' }
    });

    return res.json({
      success: true,
      data: {
        ...profile,
        secondaryRoles: JSON.parse(profile.secondaryRoles || '[]'),
        skills: JSON.parse(profile.skills || '[]'),
        languages: JSON.parse(profile.languages || '[]'),
        genres: JSON.parse(profile.genres || '[]'),
        willingToWorkIn: JSON.parse(profile.willingToWorkIn || '[]'),
        lookingFor: JSON.parse(profile.lookingFor || '[]'),
        socialLinks: profile.socialLinks ? JSON.parse(profile.socialLinks) : {},
        followersCount,
        followingCount,
        connectionsCount
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const {
      fullName, bio, avatarUrl, coverUrl, primaryRole, secondaryRoles, skills,
      yearsOfExperience, languages, genres, city, state, country, basedIn,
      willingToWorkIn, availability, lookingFor, imdbUrl, socialLinks
    } = req.body;

    const profile = await prisma.profile.update({
      where: { userId: req.user.id },
      data: {
        ...(fullName && { fullName }),
        ...(bio !== undefined && { bio }),
        ...(avatarUrl && { avatarUrl }),
        ...(coverUrl && { coverUrl }),
        ...(primaryRole && { primaryRole }),
        ...(secondaryRoles && { secondaryRoles: JSON.stringify(secondaryRoles) }),
        ...(skills && { skills: JSON.stringify(skills) }),
        ...(yearsOfExperience !== undefined && { yearsOfExperience: Number(yearsOfExperience) }),
        ...(languages && { languages: JSON.stringify(languages) }),
        ...(genres && { genres: JSON.stringify(genres) }),
        ...(city && { city, basedIn: city }),
        ...(state && { state }),
        ...(country && { country }),
        ...(willingToWorkIn && { willingToWorkIn: JSON.stringify(willingToWorkIn) }),
        ...(availability && { availability }),
        ...(lookingFor && { lookingFor: JSON.stringify(lookingFor) }),
        ...(imdbUrl !== undefined && { imdbUrl }),
        ...(socialLinks && { socialLinks: JSON.stringify(socialLinks) })
      }
    });

    return res.json({ success: true, data: profile });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addPortfolioItem = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const profile = await prisma.profile.findUnique({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });

    const item = await prisma.portfolioItem.create({
      data: {
        profileId: profile.id,
        title: req.body.title,
        thumbnail: req.body.thumbnail,
        year: req.body.year ? Number(req.body.year) : undefined,
        format: req.body.format,
        genre: req.body.genre,
        language: req.body.language,
        userRole: req.body.userRole,
        description: req.body.description,
        videoUrl: req.body.videoUrl,
        externalUrl: req.body.externalUrl,
        awards: JSON.stringify(req.body.awards || []),
        festivals: JSON.stringify(req.body.festivals || [])
      }
    });

    return res.status(201).json({ success: true, data: item });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addCredit = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const profile = await prisma.profile.findUnique({ where: { userId: req.user.id } });
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });

    const credit = await prisma.credit.create({
      data: {
        profileId: profile.id,
        projectTitle: req.body.projectTitle,
        projectId: req.body.projectId,
        role: req.body.role,
        year: req.body.year ? Number(req.body.year) : undefined,
        format: req.body.format,
        verified: true
      }
    });

    return res.status(201).json({ success: true, data: credit });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
