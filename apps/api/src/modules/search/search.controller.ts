import { Request, Response } from 'express';
import { prisma } from '../../config/prisma';

export const globalSearch = async (req: Request, res: Response) => {
  try {
    const q = (req.query.q as string || '').trim();
    if (!q) {
      return res.json({
        success: true,
        results: { users: [], posts: [], projects: [], opportunities: [] }
      });
    }

    const [users, posts, projects, opportunities] = await Promise.all([
      prisma.user.findMany({
        where: {
          OR: [
            { email: { contains: q } },
            { profile: { fullName: { contains: q } } },
            { profile: { username: { contains: q } } },
            { profile: { primaryRole: { contains: q } } },
            { profile: { city: { contains: q } } },
            { profile: { skills: { contains: q } } }
          ]
        },
        include: { profile: true },
        take: 10
      }),
      prisma.post.findMany({
        where: {
          OR: [
            { content: { contains: q } },
            { hashtags: { contains: q } }
          ]
        },
        include: { author: { include: { profile: true } }, media: true },
        take: 10
      }),
      prisma.project.findMany({
        where: {
          privacy: 'PUBLIC',
          OR: [
            { title: { contains: q } },
            { logline: { contains: q } },
            { genre: { contains: q } },
            { language: { contains: q } }
          ]
        },
        include: { owner: { include: { profile: true } } },
        take: 10
      }),
      prisma.opportunity.findMany({
        where: {
          isOpen: true,
          OR: [
            { title: { contains: q } },
            { roleRequired: { contains: q } },
            { description: { contains: q } },
            { location: { contains: q } }
          ]
        },
        include: { owner: { include: { profile: true } } },
        take: 10
      })
    ]);

    return res.json({
      success: true,
      query: q,
      results: {
        users: users.map((u: any) => ({
          id: u.id,
          email: u.email,
          profile: u.profile
        })),
        posts: posts.map((p: any) => ({
          id: p.id,
          authorName: p.author.profile?.fullName || p.author.email,
          authorUsername: p.author.profile?.username,
          authorAvatar: p.author.profile?.avatarUrl,
          content: p.content,
          createdAt: p.createdAt
        })),
        projects: projects.map((pr: any) => ({
          id: pr.id,
          title: pr.title,
          logline: pr.logline,
          genre: pr.genre,
          format: pr.format,
          ownerName: pr.owner.profile?.fullName
        })),
        opportunities: opportunities.map((o: any) => ({
          id: o.id,
          title: o.title,
          roleRequired: o.roleRequired,
          location: o.location,
          ownerName: o.owner.profile?.fullName
        }))
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
