import { Types } from 'mongoose';
import logger from '../../config/logger.js';
import { AccountStatus, UserRole } from '../users/user.enums.js';
import { UserModel } from '../users/user.model.js';
import { CareerJourneyModel } from '../career-journey/career-journey.model.js';
import { CareerDomainModel } from '../../master-data/career-domain/career-domain.schema.js';
import { CareerRoleModel } from '../../master-data/career-role/career-role.schema.js';
import { INotification, NotificationModel } from './notification.model.js';

export interface BroadcastTargetOptions {
  targetCohort: string;
  cohortFilter?: string | null;
}

export interface DispatchNotificationInput {
  userIds: Types.ObjectId[];
  title: string;
  body: string;
  type?: INotification['type'];
  metadata?: Record<string, unknown>;
}

export interface DispatchResult {
  inAppCreatedCount: number;
  pushAttemptedCount: number;
  pushDeliveredCount: number;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

class NotificationDispatchService {
  async resolveTargetLearnerIds(
    options: BroadcastTargetOptions
  ): Promise<Types.ObjectId[]> {
    const cohort = (options.targetCohort || 'ALL').toUpperCase();
    const filterValue = options.cohortFilter?.trim();

    if (cohort !== 'ALL' && filterValue) {
      const pattern = new RegExp(`^${escapeRegex(filterValue)}$`, 'i');

      if (cohort === 'DOMAIN') {
        const domain = await CareerDomainModel.findOne({
          $or: [{ name: pattern }, { slug: pattern }],
        })
          .select('_id')
          .lean();

        if (!domain) return [];

        const userIds = await CareerJourneyModel.distinct('userId', {
          careerDomainId: domain._id,
        });
        if (userIds.length === 0) return [];

        const users = await UserModel.find({
          _id: { $in: userIds },
          role: UserRole.USER,
          deletedAt: null,
          accountStatus: AccountStatus.ACTIVE,
        })
          .select('_id')
          .lean();

        return users.map((u) => u._id);
      }

      if (cohort === 'ROLE') {
        const role = await CareerRoleModel.findOne({
          $or: [{ name: pattern }, { slug: pattern }],
        })
          .select('_id')
          .lean();

        if (!role) return [];

        const userIds = await CareerJourneyModel.distinct('userId', {
          careerRoleId: role._id,
        });
        if (userIds.length === 0) return [];

        const users = await UserModel.find({
          _id: { $in: userIds },
          role: UserRole.USER,
          deletedAt: null,
          accountStatus: AccountStatus.ACTIVE,
        })
          .select('_id')
          .lean();

        return users.map((u) => u._id);
      }
    }

    const learners = await UserModel.find({
      role: UserRole.USER,
      deletedAt: null,
      accountStatus: AccountStatus.ACTIVE,
    })
      .select('_id')
      .lean();

    return learners.map((u) => u._id);
  }

  async dispatchToUsers(input: DispatchNotificationInput): Promise<DispatchResult> {
    if (input.userIds.length === 0) {
      return {
        inAppCreatedCount: 0,
        pushAttemptedCount: 0,
        pushDeliveredCount: 0,
      };
    }

    const notifType = input.type || 'GENERAL';
    const docs = input.userIds.map((userId) => ({
      userId,
      title: input.title,
      body: input.body,
      type: notifType,
      read: false,
      metadata: input.metadata ?? {},
    }));

    const inserted = await NotificationModel.insertMany(docs, { ordered: false });

    const fcmServerKey = process.env.FCM_SERVER_KEY?.trim();
    if (!fcmServerKey) {
      return {
        inAppCreatedCount: inserted.length,
        pushAttemptedCount: 0,
        pushDeliveredCount: 0,
      };
    }

    const usersWithTokens = await UserModel.find({
      _id: { $in: input.userIds },
      'pushTokens.0': { $exists: true },
    })
      .select('_id pushTokens')
      .lean();

    const tokens = Array.from(
      new Set(
        usersWithTokens.flatMap((u) =>
          (u.pushTokens || []).map((t) => t.token).filter(Boolean)
        )
      )
    );

    if (tokens.length === 0) {
      return {
        inAppCreatedCount: inserted.length,
        pushAttemptedCount: 0,
        pushDeliveredCount: 0,
      };
    }

    let pushDeliveredCount = 0;
    const invalidTokens: string[] = [];
    const batchSize = 500;

    for (let i = 0; i < tokens.length; i += batchSize) {
      const batch = tokens.slice(i, i + batchSize);
      try {
        const response = await fetch('https://fcm.googleapis.com/fcm/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `key=${fcmServerKey}`,
          },
          body: JSON.stringify({
            registration_ids: batch,
            notification: {
              title: input.title,
              body: input.body,
            },
            data: {
              type: notifType,
              ...(input.metadata ?? {}),
            },
          }),
        });

        if (response.ok) {
          const result = (await response.json()) as {
            success?: number;
            results?: Array<{ error?: string }>;
          };
          pushDeliveredCount += result.success ?? 0;

          if (Array.isArray(result.results)) {
            result.results.forEach((item, idx) => {
              if (
                item.error === 'NotRegistered' ||
                item.error === 'InvalidRegistration'
              ) {
                invalidTokens.push(batch[idx]);
              }
            });
          }
        } else {
          logger.warn(
            { status: response.status },
            'FCM push dispatch returned non-OK status'
          );
        }
      } catch (err) {
        logger.warn({ err }, 'FCM push dispatch request failed');
      }
    }

    if (invalidTokens.length > 0) {
      await UserModel.updateMany(
        { 'pushTokens.token': { $in: invalidTokens } },
        { $pull: { pushTokens: { token: { $in: invalidTokens } } } }
      );
    }

    return {
      inAppCreatedCount: inserted.length,
      pushAttemptedCount: tokens.length,
      pushDeliveredCount,
    };
  }
}

export const notificationDispatchService = new NotificationDispatchService();
