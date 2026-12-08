import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

testConnection();

// Blueprint validation constants synchronized with firebase-blueprint.json & firestore.rules
export const BLUEPRINT_LIMITS = {
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
  MAX_ID_LEN: 128,
  DISPLAY_NAME_MAX: 80,
  AVATAR_URL_MAX: 500,
  CITY_MAX: 100,
  JOINED_DATE_MAX: 40,
  EMAIL_MAX: 254,
  PHONE_MAX: 30,
  ZIP_MAX: 20,
  TITLE_MIN: 3,
  TITLE_MAX: 160,
  CATEGORY_MAX: 80,
  SUBCATEGORY_MAX: 80,
  BRAND_MAX: 80,
  SIZE_MAX: 60,
  LOCATION_MAX: 100,
  NEIGHBORHOOD_MAX: 100,
  DESCRIPTION_MIN: 5,
  DESCRIPTION_MAX: 4000,
  CONDITION_MAX: 60,
  IMAGES_MAX_COUNT: 10,
  IMAGE_URL_MAX: 500,
  ATTR_MAX_COUNT: 15,
  ATTR_LABEL_MAX: 60,
  ATTR_VALUE_MAX: 120,
  MSG_TEXT_MAX: 2000,
  FORUM_CONTENT_MIN: 3,
  FORUM_CONTENT_MAX: 4000,
  PRICE_MAX: 10000000,
} as const;

export function sanitizeStr(value: string | undefined | null, maxLen: number, fallback = ''): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLen);
}

export function sanitizeId(value: string): string {
  const cleaned = value.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, BLUEPRINT_LIMITS.MAX_ID_LEN);
  return cleaned || `id-${Date.now()}`;
}

export function clampPrice(value: number | undefined | null): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(num, BLUEPRINT_LIMITS.PRICE_MAX);
}
