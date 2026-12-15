import { initializeApp } from 'firebase/app';
import { browserSessionPersistence, getAuth, GoogleAuthProvider, setPersistence } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const SESSION_AUTH_FLAG = 'sf_academy_session_auth';

export async function ensureSessionPersistence(): Promise<void> {
  try {
    await setPersistence(auth, browserSessionPersistence);
  } catch {
    // Fallback if browser restricts sessionStorage persistence
  }
}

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
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Firebase client is offline. Please check your Firebase configuration.');
      return false;
    }
    return true;
  }
}

void testConnection();

export function formatAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';
  const rawMessage = err instanceof Error ? err.message : String(err || '');

  switch (code) {
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google sign-in popup. Please allow popups for this site and click Sign In again.';
    case 'auth/popup-closed-by-user':
      return 'The Google sign-in window was closed before completing sign-in. Please try again.';
    case 'auth/cancelled-popup-request':
      return 'A sign-in window is already open or was interrupted. Please try clicking Sign In once.';
    case 'auth/unauthorized-domain':
      return `This domain (${typeof window !== 'undefined' ? window.location.hostname : 'current host'}) is not authorized for Google Sign-In in Firebase.`;
    case 'auth/network-request-failed':
      return 'Network error while contacting Google Sign-In. Check your internet connection and try again.';
    case 'auth/operation-not-allowed':
      return 'Google Sign-In is currently disabled in the Firebase project configuration.';
    case 'auth/web-storage-unsupported':
      return 'Browser storage or third-party cookies are disabled. Enable cookies/storage and try again.';
    default:
      break;
  }

  // Extract readable message if handleFirestoreError serialized a JSON payload
  if (rawMessage.startsWith('{')) {
    try {
      const parsed = JSON.parse(rawMessage) as { error?: string; path?: string };
      if (parsed.error) {
        if (parsed.error.toLowerCase().includes('missing or insufficient permissions')) {
          return 'Your Google sign-in succeeded, but workspace profile permissions were rejected. Please verify your email or retry.';
        }
        return parsed.error;
      }
    } catch {
      // fall through
    }
  }

  return rawMessage || 'Unable to sign in. Please try again.';
}
