import { ActivityLog } from "@/models/ActivityLog";

export async function logActivity(params: {
  actorId?: string;
  actorName: string;
  action: string;
  entityType: string;
  entityId?: string;
  details?: string;
}) {
  try {
    await ActivityLog.create({
      actorId: params.actorId || "",
      actorName: params.actorName,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId || "",
      details: params.details || "",
    });
  } catch {
    // Non-blocking audit log write
  }
}
