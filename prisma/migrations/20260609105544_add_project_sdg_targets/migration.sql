-- CreateTable
CREATE TABLE "public"."ProjectSdgTarget" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "sdgId" INTEGER NOT NULL,
    "sdgTargetId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProjectSdgTarget_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProjectSdgTarget_projectId_idx" ON "public"."ProjectSdgTarget"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "ProjectSdgTarget_projectId_sdgTargetId_key" ON "public"."ProjectSdgTarget"("projectId", "sdgTargetId");

-- AddForeignKey
ALTER TABLE "public"."ProjectSdgTarget" ADD CONSTRAINT "ProjectSdgTarget_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "public"."Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProjectSdgTarget" ADD CONSTRAINT "ProjectSdgTarget_sdgId_fkey" FOREIGN KEY ("sdgId") REFERENCES "public"."SDG"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProjectSdgTarget" ADD CONSTRAINT "ProjectSdgTarget_sdgTargetId_fkey" FOREIGN KEY ("sdgTargetId") REFERENCES "public"."SDGTarget"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
