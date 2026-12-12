import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { FriendshipRecord, GiftEvent, RoomMessage, UserProfile, VoiceRoom } from '../types';

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128) || 'id_default';
}

function sanitizeHandle(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_.]/g, '').slice(0, 32);
  return cleaned.length >= 2 ? cleaned : `user_${Date.now().toString().slice(-6)}`;
}

const PRIMARY_OWNER_EMAIL = 'zzam8160@gmail.com';

export async function syncSignedInUserProfile(authUser: User): Promise<UserProfile> {
  const uid = sanitizeId(authUser.uid);
  const userPath = `users/${uid}`;
  const privatePath = `users/${uid}/private/info`;
  const isOwnerEmail = (authUser.email || '').trim().toLowerCase() === PRIMARY_OWNER_EMAIL;

  try {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);

    if (snap.exists()) {
      const data = snap.data();
      return {
        uid,
        displayName: String(data.displayName || authUser.displayName || 'مستخدم سَمَر').slice(0, 50),
        handle: String(data.handle || 'samar.user'),
        avatarUrl: String(data.avatarUrl || authUser.photoURL || ''),
        bio: String(data.bio || 'عضو في مجتمع سَمَر الصوتي'),
        coins: Number(data.coins ?? 3500),
        totalGiftsSent: Number(data.totalGiftsSent ?? 0),
        totalGiftsReceived: Number(data.totalGiftsReceived ?? 0),
        level: Number(data.level ?? 1),
        vipTier: isOwnerEmail ? 'royal' : ((data.vipTier as UserProfile['vipTier']) || 'none'),
        isAdmin: isOwnerEmail,
        isPrimaryOwner: isOwnerEmail,
        hasUnlimitedCoins: isOwnerEmail,
        isOnline: true,
      };
    }

    const displayName = (authUser.displayName || 'عضو سَمَر').trim().slice(0, 50);
    const handle = sanitizeHandle(authUser.email?.split('@')[0] || `samar_${uid.slice(0, 6)}`);
    const avatarUrl = (authUser.photoURL || '').slice(0, 500);

    const newProfile: UserProfile = {
      uid,
      displayName,
      handle,
      avatarUrl,
      bio: 'مستمع ومتفاعل في غرف سَمَر الصوتية',
      coins: 3500,
      totalGiftsSent: 0,
      totalGiftsReceived: 0,
      level: 1,
      vipTier: isOwnerEmail ? 'royal' : 'none',
      isAdmin: isOwnerEmail,
      isPrimaryOwner: isOwnerEmail,
      hasUnlimitedCoins: isOwnerEmail,
      isOnline: true,
    };

    const batch = writeBatch(db);
    batch.set(userRef, {
      uid,
      displayName: newProfile.displayName,
      handle: newProfile.handle,
      avatarUrl: newProfile.avatarUrl,
      bio: newProfile.bio,
      coins: newProfile.coins,
      totalGiftsSent: 0,
      totalGiftsReceived: 0,
      level: 1,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'users', uid, 'private', 'info'), {
      uid,
      email: (authUser.email || '').slice(0, 120),
      createdAt: serverTimestamp(),
    });
    await batch.commit();

    return newProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${userPath} / ${privatePath}`);
  }
}

export async function fetchPublicUsers(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const q = query(collection(db, path), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: String(data.uid),
        displayName: String(data.displayName),
        handle: String(data.handle),
        avatarUrl: String(data.avatarUrl || ''),
        bio: String(data.bio || ''),
        coins: Number(data.coins ?? 0),
        totalGiftsSent: Number(data.totalGiftsSent ?? 0),
        totalGiftsReceived: Number(data.totalGiftsReceived ?? 0),
        level: Number(data.level ?? 1),
        isOnline: true,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createFirestoreRoom(room: VoiceRoom): Promise<void> {
  const roomId = sanitizeId(room.id);
  const path = `rooms/${roomId}`;
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'rooms', roomId), {
      roomNumber: room.roomNumber ?? 10000,
      title: room.title.trim().slice(0, 80),
      category: room.category.slice(0, 40),
      description: room.description.trim().slice(0, 240),
      backgroundId: (room.backgroundId || 'theme_royal_spotlight').slice(0, 64),
      announcement: (room.announcement || '').slice(0, 240),
      privacy: room.privacy ?? 'public',
      hasPassword: Boolean(room.hasPassword),
      language: room.language ?? 'ar',
      isFeatured: Boolean(room.isFeatured),
      hostId: sanitizeId(room.hostId),
      hostName: room.hostName.trim().slice(0, 50),
      maxSeats: Math.min(16, Math.max(4, room.maxSeats)),
      status: 'live',
      listenerCount: room.listenerCount,
      giftCoinsTotal: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    for (const seat of room.seats) {
      batch.set(doc(db, 'rooms', roomId, 'seats', `seat_${seat.seatIndex}`), {
        seatIndex: seat.seatIndex,
        occupiedByUid: seat.occupiedByUid ? sanitizeId(seat.occupiedByUid) : '',
        displayName: seat.displayName.slice(0, 50),
        isMuted: seat.isMuted,
        isLocked: seat.isLocked,
        isHost: Boolean(seat.isHost),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateFirestoreCoins(
  uid: string,
  newCoins: number,
  totalGiftsSent: number
): Promise<void> {
  const safeUid = sanitizeId(uid);
  const path = `users/${safeUid}`;
  try {
    await updateDoc(doc(db, 'users', safeUid), {
      coins: Math.max(0, newCoins),
      totalGiftsSent: Math.max(0, totalGiftsSent),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function recordFirestoreGift(event: GiftEvent): Promise<void> {
  const txId = sanitizeId(event.id);
  const roomId = sanitizeId(event.roomId);
  const path = `giftTransactions/${txId}`;
  try {
    await setDoc(doc(db, 'giftTransactions', txId), {
      roomId,
      senderId: sanitizeId(event.senderId),
      senderName: event.senderName.slice(0, 50),
      recipientId: sanitizeId(event.recipientId),
      recipientName: event.recipientName.slice(0, 50),
      giftId: event.gift.id.slice(0, 40),
      giftName: event.gift.name.slice(0, 50),
      coinsSpent: event.totalCoins,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function createFirestoreFriendRequest(record: FriendshipRecord): Promise<void> {
  const frId = sanitizeId(record.id);
  const path = `friendships/${frId}`;
  try {
    await setDoc(doc(db, 'friendships', frId), {
      requesterId: sanitizeId(record.requesterId),
      recipientId: sanitizeId(record.recipientId),
      requesterName: record.requesterName.slice(0, 50),
      recipientName: record.recipientName.slice(0, 50),
      status: 'pending',
      participants: [sanitizeId(record.requesterId), sanitizeId(record.recipientId)],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateFirestoreFriendStatus(
  friendshipId: string,
  status: 'accepted' | 'declined'
): Promise<void> {
  const frId = sanitizeId(friendshipId);
  const path = `friendships/${frId}`;
  try {
    await updateDoc(doc(db, 'friendships', frId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeFriendships(
  uid: string,
  onData: (records: FriendshipRecord[]) => void
): () => void {
  const path = 'friendships';
  const q = query(
    collection(db, path),
    where('participants', 'array-contains', sanitizeId(uid)),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: FriendshipRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          requesterId: String(data.requesterId),
          recipientId: String(data.recipientId),
          requesterName: String(data.requesterName),
          recipientName: String(data.recipientName),
          status: data.status as 'pending' | 'accepted' | 'declined',
          participants: [String(data.participants[0]), String(data.participants[1])],
          createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
        };
      });
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeLiveRooms(onData: (rooms: Partial<VoiceRoom>[]) => void): () => void {
  const path = 'rooms';
  const q = query(
    collection(db, path),
    where('status', '==', 'live'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title),
          category: data.category as VoiceRoom['category'],
          description: String(data.description || ''),
          hostId: String(data.hostId),
          hostName: String(data.hostName),
          maxSeats: Number(data.maxSeats ?? 8),
          status: 'live' as const,
          listenerCount: Number(data.listenerCount ?? 1),
          giftCoinsTotal: Number(data.giftCoinsTotal ?? 0),
          createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
        };
      });
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function postFirestoreRoomMessage(msg: RoomMessage): Promise<void> {
  const roomId = sanitizeId(msg.roomId);
  const msgId = sanitizeId(msg.id);
  const path = `rooms/${roomId}/messages/${msgId}`;
  try {
    await setDoc(doc(db, 'rooms', roomId, 'messages', msgId), {
      roomId,
      senderId: sanitizeId(msg.senderId),
      senderName: msg.senderName.slice(0, 50),
      text: msg.text.slice(0, 400),
      type: msg.type,
      ...(msg.giftId ? { giftId: msg.giftId.slice(0, 40) } : {}),
      ...(typeof msg.giftCoins === 'number' ? { giftCoins: msg.giftCoins } : {}),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
