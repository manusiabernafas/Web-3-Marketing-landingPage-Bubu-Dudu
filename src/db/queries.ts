import { and, desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import { communityMessages, savedEstimates, users } from './schema.ts';

export async function getOrCreateUser(uid: string, email: string, displayName: string) {
  try {
    const safeName = displayName.trim().slice(0, 60) || email.split('@')[0] || 'Bubu Fan';
    const result = await db
      .insert(users)
      .values({ uid, email, displayName: safeName })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email, displayName: safeName },
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Gagal memproses akun pengguna. Silakan coba lagi.', { cause: error });
  }
}

export async function listCommunityMessages(limit = 30) {
  try {
    return await db
      .select({
        id: communityMessages.id,
        authorName: communityMessages.authorName,
        authorUid: users.uid,
        mood: communityMessages.mood,
        message: communityMessages.message,
        likesCount: communityMessages.likesCount,
        createdAt: communityMessages.createdAt,
      })
      .from(communityMessages)
      .innerJoin(users, eq(communityMessages.userId, users.id))
      .orderBy(desc(communityMessages.createdAt))
      .limit(limit);
  } catch (error) {
    console.error('Failed to list community messages:', error);
    throw new Error('Gagal memuat pesan komunitas.', { cause: error });
  }
}

export async function createCommunityMessage(params: {
  userId: number;
  authorName: string;
  mood: string;
  message: string;
}) {
  try {
    const [created] = await db
      .insert(communityMessages)
      .values({
        userId: params.userId,
        authorName: params.authorName,
        mood: params.mood,
        message: params.message,
      })
      .returning();
    return created;
  } catch (error) {
    console.error('Failed to insert community message:', error);
    throw new Error('Gagal menyimpan pesan komunitas.', { cause: error });
  }
}

export async function likeCommunityMessage(messageId: number) {
  try {
    const [updated] = await db
      .update(communityMessages)
      .set({ likesCount: sql`${communityMessages.likesCount} + 1` })
      .where(eq(communityMessages.id, messageId))
      .returning();
    return updated ?? null;
  } catch (error) {
    console.error('Failed to like community message:', error);
    throw new Error('Gagal memberi suka pada pesan.', { cause: error });
  }
}

export async function deleteCommunityMessageForUid(messageId: number, uid: string) {
  try {
    const [userRow] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);

    if (!userRow) return false;

    const deleted = await db
      .delete(communityMessages)
      .where(
        and(
          eq(communityMessages.id, messageId),
          eq(communityMessages.userId, userRow.id),
        ),
      )
      .returning({ id: communityMessages.id });

    return deleted.length > 0;
  } catch (error) {
    console.error('Failed to delete community message:', error);
    throw new Error('Gagal menghapus pesan.', { cause: error });
  }
}

export async function listSavedEstimatesForUid(uid: string) {
  try {
    return await db
      .select({
        id: savedEstimates.id,
        currency: savedEstimates.currency,
        amount: savedEstimates.amount,
        usdValue: savedEstimates.usdValue,
        estimatedBubudu: savedEstimates.estimatedBubudu,
        note: savedEstimates.note,
        createdAt: savedEstimates.createdAt,
      })
      .from(savedEstimates)
      .innerJoin(users, eq(savedEstimates.userId, users.id))
      .where(eq(users.uid, uid))
      .orderBy(desc(savedEstimates.createdAt))
      .limit(20);
  } catch (error) {
    console.error('Failed to list saved estimates:', error);
    throw new Error('Gagal memuat riwayat kalkulasi.', { cause: error });
  }
}

export async function createSavedEstimate(params: {
  userId: number;
  currency: string;
  amount: number;
  usdValue: number;
  estimatedBubudu: number;
  note: string;
}) {
  try {
    const [created] = await db
      .insert(savedEstimates)
      .values({
        userId: params.userId,
        currency: params.currency,
        amount: params.amount,
        usdValue: params.usdValue,
        estimatedBubudu: params.estimatedBubudu,
        note: params.note,
      })
      .returning();
    return created;
  } catch (error) {
    console.error('Failed to save estimate:', error);
    throw new Error('Gagal menyimpan simulasi kalkulasi.', { cause: error });
  }
}

export async function deleteSavedEstimateForUid(estimateId: number, uid: string) {
  try {
    const [userRow] = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);

    if (!userRow) return false;

    const deleted = await db
      .delete(savedEstimates)
      .where(
        and(
          eq(savedEstimates.id, estimateId),
          eq(savedEstimates.userId, userRow.id),
        ),
      )
      .returning({ id: savedEstimates.id });

    return deleted.length > 0;
  } catch (error) {
    console.error('Failed to delete saved estimate:', error);
    throw new Error('Gagal menghapus riwayat kalkulasi.', { cause: error });
  }
}
