import { Response } from 'express';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export const getConversations = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const conversations = await prisma.conversation.findMany({
      where: {
        members: {
          some: { userId: req.user.id }
        }
      },
      include: {
        members: {
          include: {
            user: { include: { profile: true } }
          }
        },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
          include: {
            sender: { include: { profile: true } }
          }
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    const formatted = conversations.map((c: any) => {
      const lastMsg = c.messages[0];
      return {
        id: c.id,
        title: c.title,
        isGroup: c.isGroup,
        isProjectChat: c.isProjectChat,
        projectId: c.projectId,
        members: c.members.map((m: any) => ({
          userId: m.userId,
          fullName: m.user.profile?.fullName || m.user.email,
          avatarUrl: m.user.profile?.avatarUrl,
          role: m.user.profile?.primaryRole || 'Member'
        })),
        lastMessage: lastMsg ? {
          id: lastMsg.id,
          conversationId: lastMsg.conversationId,
          senderId: lastMsg.senderId,
          senderName: lastMsg.sender?.profile?.fullName || lastMsg.sender?.email,
          senderAvatar: lastMsg.sender?.profile?.avatarUrl,
          content: lastMsg.content,
          attachmentUrl: lastMsg.attachmentUrl,
          readBy: JSON.parse(lastMsg.readBy || '[]'),
          createdAt: lastMsg.createdAt.toISOString()
        } : undefined,
        updatedAt: c.updatedAt.toISOString()
      };
    });

    return res.json({ success: true, conversations: formatted });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getMessages = async (req: AuthRequest, res: Response) => {
  try {
    const { conversationId } = req.params;
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });

    const messages = await prisma.message.findMany({
      where: { conversationId },
      include: {
        sender: { include: { profile: true } }
      },
      orderBy: { createdAt: 'asc' }
    });

    const formatted = messages.map((m: any) => ({
      id: m.id,
      conversationId: m.conversationId,
      senderId: m.senderId,
      senderName: m.sender.profile?.fullName || m.sender.email,
      senderAvatar: m.sender.profile?.avatarUrl,
      content: m.content,
      attachmentUrl: m.attachmentUrl,
      readBy: JSON.parse(m.readBy || '[]'),
      createdAt: m.createdAt.toISOString()
    }));

    return res.json({ success: true, messages: formatted });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const sendMessage = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const { conversationId, receiverId, content, attachmentUrl } = req.body;

    if (!content && !attachmentUrl) {
      return res.status(400).json({ success: false, message: 'Message content or attachment required' });
    }

    let targetConvId = conversationId;

    if (!targetConvId && receiverId) {
      const existingConv = await prisma.conversation.findFirst({
        where: {
          isGroup: false,
          AND: [
            { members: { some: { userId: req.user.id } } },
            { members: { some: { userId: receiverId } } }
          ]
        }
      });

      if (existingConv) {
        targetConvId = existingConv.id;
      } else {
        const newConv = await prisma.conversation.create({
          data: {
            isGroup: false,
            members: {
              create: [
                { userId: req.user.id },
                { userId: receiverId }
              ]
            }
          }
        });
        targetConvId = newConv.id;
      }
    }

    if (!targetConvId) {
      return res.status(400).json({ success: false, message: 'Conversation ID or receiverId required' });
    }

    const message = await prisma.message.create({
      data: {
        conversationId: targetConvId,
        senderId: req.user.id,
        content: content || '',
        attachmentUrl,
        readBy: JSON.stringify([req.user.id])
      },
      include: {
        sender: { include: { profile: true } }
      }
    });

    await prisma.conversation.update({
      where: { id: targetConvId },
      data: { updatedAt: new Date() }
    });

    const formatted = {
      id: message.id,
      conversationId: message.conversationId,
      senderId: message.senderId,
      senderName: message.sender.profile?.fullName || message.sender.email,
      senderAvatar: message.sender.profile?.avatarUrl,
      content: message.content,
      attachmentUrl: message.attachmentUrl,
      readBy: [req.user.id],
      createdAt: message.createdAt.toISOString()
    };

    return res.status(201).json({ success: true, message: formatted });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
