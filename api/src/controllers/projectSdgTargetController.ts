import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

export const getProjectSdgTargets = async (req: Request, res: Response) => {
  try {
    const projectId = String(req.params.projectId);

    const targets = await prisma.projectSdgTarget.findMany({
      where: { projectId },
      include: {
        sdg: true,
        sdgTarget: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    res.json(targets);
  } catch {
    res.status(500).json({ message: "Failed to fetch project SDG targets." });
  }
};

export const replaceProjectSdgTargets = async (req: Request, res: Response) => {
  try {
    const projectId = String(req.params.projectId);

    const { targets } = req.body as {
      targets: {
        sdgId: number;
        sdgTargetIds: string[];
      }[];
    };

    await prisma.projectSdgTarget.deleteMany({
      where: { projectId },
    });

    const data = targets.flatMap((row) =>
      row.sdgTargetIds.map((sdgTargetId) => ({
        projectId,
        sdgId: row.sdgId,
        sdgTargetId,
      }))
    );

    if (data.length > 0) {
      await prisma.projectSdgTarget.createMany({
        data,
        skipDuplicates: true,
      });
    }

    res.json({ message: "Project SDG targets saved successfully." });
  } catch {
    res.status(500).json({ message: "Failed to save project SDG targets." });
  }
};