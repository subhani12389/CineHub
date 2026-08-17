import { Request, Response } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export const getFeed = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const posts = await prisma.post.findMany({
      take: 20,
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            profile: {
              select: {
                fullName: true,
                username: true,
                avatarUrl: true,
                primaryRole: true,
                city: true
              }
            }
          }
        },
        media: true,
        comments: {
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: { author: { include: { profile: true } } }
        },
        likes: userId ? { where: { userId } } : false,
        saves: userId ? { where: { userId } } : false,
      }
    });

    const formatted = posts.map((p: any) => ({
      id: p.id,
      authorId: p.authorId,
      authorName: p.author.profile?.fullName || 'Cinema Professional',
      authorUsername: p.author.profile?.username || 'cinema_user',
      authorAvatar: p.author.profile?.avatarUrl,
      authorRole: p.author.profile?.primaryRole || 'Filmmaker',
      authorLocation: p.author.profile?.city || 'Hyderabad',
      content: p.content,
      media: p.media,
      hashtags: JSON.parse(p.hashtags || '[]'),
      likesCount: p.likesCount,
      commentsCount: p.commentsCount,
      comments: p.comments.map((c: any) => ({
        id: c.id,
        authorName: c.author?.profile?.fullName || c.author?.email || 'Filmmaker',
        content: c.content,
        createdAt: c.createdAt.toISOString()
      })),
      isLiked: userId ? (p.likes && p.likes.length > 0) : false,
      isSaved: userId ? (p.saves && p.saves.length > 0) : false,
      createdAt: p.createdAt.toISOString()
    }));

    return res.json({ success: true, posts: formatted, data: formatted });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createPost = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const { content, hashtags, media } = req.body;
    if (!content) return res.status(400).json({ success: false, message: 'Content required' });

    const post = await prisma.post.create({
      data: {
        authorId: req.user.id,
        content,
        hashtags: JSON.stringify(hashtags || []),
        media: {
          create: (media || []).map((m: any) => ({
            url: m.url,
            type: m.type || 'IMAGE',
            thumbnailUrl: m.thumbnailUrl
          }))
        }
      },
      include: {
        author: {
          select: {
            profile: true
          }
        },
        media: true
      }
    });

    const formatted = {
      id: post.id,
      authorId: post.authorId,
      authorName: post.author.profile?.fullName || 'Cinema Professional',
      authorUsername: post.author.profile?.username || 'cinema_user',
      authorAvatar: post.author.profile?.avatarUrl,
      authorRole: post.author.profile?.primaryRole || 'Filmmaker',
      authorLocation: post.author.profile?.city || 'Hyderabad',
      content: post.content,
      media: post.media,
      hashtags: JSON.parse(post.hashtags || '[]'),
      likesCount: 0,
      commentsCount: 0,
      isLiked: false,
      isSaved: false,
      createdAt: post.createdAt.toISOString()
    };

    return res.status(201).json({
      success: true,
      post: formatted,
      data: formatted
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleLike = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const { postId } = req.params;
    const userId = req.user.id;

    const existingLike = await prisma.like.findUnique({
      where: { postId_userId: { postId, userId } }
    });

    let liked = false;
    if (existingLike) {
      await prisma.like.delete({ where: { id: existingLike.id } });
      await prisma.post.update({ where: { id: postId }, data: { likesCount: { decrement: 1 } } });
      liked = false;
    } else {
      await prisma.like.create({ data: { postId, userId } });
      await prisma.post.update({ where: { id: postId }, data: { likesCount: { increment: 1 } } });
      liked = true;
    }

    const updatedPost = await prisma.post.findUnique({ where: { id: postId } });

    return res.json({ success: true, liked, isLiked: liked, likesCount: updatedPost?.likesCount || 0 });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addComment = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const { postId } = req.params;
    const { content } = req.body;

    if (!content) return res.status(400).json({ success: false, message: 'Comment content required' });

    const comment = await prisma.comment.create({
      data: {
        postId,
        authorId: req.user.id,
        content
      },
      include: {
        author: {
          select: {
            profile: true
          }
        }
      }
    });

    await prisma.post.update({ where: { id: postId }, data: { commentsCount: { increment: 1 } } });

    const formattedComment = {
      id: comment.id,
      postId: comment.postId,
      authorId: comment.authorId,
      authorName: comment.author.profile?.fullName || 'Professional',
      authorUsername: comment.author.profile?.username || 'user',
      authorAvatar: comment.author.profile?.avatarUrl,
      authorRole: comment.author.profile?.primaryRole || 'Filmmaker',
      content: comment.content,
      createdAt: comment.createdAt.toISOString()
    };

    return res.status(201).json({
      success: true,
      comment: formattedComment,
      data: formattedComment
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
