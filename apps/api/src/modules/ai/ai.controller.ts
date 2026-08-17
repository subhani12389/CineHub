import { Request, Response } from 'express';
import { aiProvider } from './ai.service';
import { prisma } from '../../config/prisma';
import { AuthRequest } from '../../middleware/auth';

export const estimateBudget = async (req: AuthRequest, res: Response) => {
  try {
    const input = req.body;
    const estimate = await aiProvider.estimateBudget(input);

    if (req.user?.id) {
      await prisma.aIRequest.create({
        data: {
          userId: req.user.id,
          type: 'BUDGET_ESTIMATOR',
          inputData: JSON.stringify(input),
          status: 'COMPLETED',
          resultData: JSON.stringify(estimate)
        }
      });
    }

    return res.json({
      success: true,
      data: estimate
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const simulateWhatIf = async (req: AuthRequest, res: Response) => {
  try {
    const input = req.body;
    const result = await aiProvider.simulateWhatIf(input);
    return res.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const assistStory = async (req: AuthRequest, res: Response) => {
  try {
    const input = req.body;
    const result = await aiProvider.assistStory(input);

    if (req.user?.id) {
      await prisma.aIRequest.create({
        data: {
          userId: req.user.id,
          type: 'STORY_ASSISTANT',
          inputData: JSON.stringify(input),
          status: 'COMPLETED',
          resultData: JSON.stringify(result)
        }
      });
    }

    return res.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const generateTrailerBlueprint = async (req: AuthRequest, res: Response) => {
  try {
    const input = req.body;
    const result = await aiProvider.generateTrailerBlueprint(input);

    if (req.user?.id) {
      await prisma.aIRequest.create({
        data: {
          userId: req.user.id,
          type: 'TRAILER_BLUEPRINT',
          inputData: JSON.stringify(input),
          status: 'COMPLETED',
          resultData: JSON.stringify(result)
        }
      });
    }

    return res.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
