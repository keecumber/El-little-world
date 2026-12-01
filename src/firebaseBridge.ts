import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const OWNER_EMAIL = 'keeelisha@gmail.com';

const PORTFOLIO_SECTIONS = [
  'instagram',
  'poster',
  'books',
  'projects',
  'artwork',
  'photos',
  'music',
  'comfortZone',
  'secrets',
  'writing',
] as const;

export type PortfolioSectionId = (typeof PORTFOLIO_SECTIONS)[number];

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

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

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

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

function checkIsOwnerUser(user: User | null): boolean {
  if (!user) return false;
  return Boolean(
    user.emailVerified &&
      user.email &&
      user.email.toLowerCase() === OWNER_EMAIL.toLowerCase()
  );
}

export interface PortfolioConfigShape {
  instagram: {
    username: string;
    url: string;
    profileImage: string;
  };
  projects: Record<string, unknown>[];
  books: Record<string, unknown>[];
  artwork: {
    digital: Record<string, unknown>[];
    traditional: Record<string, unknown>[];
    sketches: Record<string, unknown>[];
    unfinished: Record<string, unknown>[];
    experiments: Record<string, unknown>[];
  };
  photos: Record<string, unknown>[];
  music: Record<string, unknown>[];
  comfortZone: Record<string, unknown>[];
  secrets: {
    secretMessages: Record<string, unknown>[];
    achievements: Record<string, unknown>[];
    hiddenPages: Record<string, unknown>[];
  };
  posterImage: string;
}

export interface ThoughtEntry {
  id: string;
  title: string;
  date: string;
  body: string;
  isDraft?: boolean;
}

const MAX_DOC_BYTES = 920000;

function assertWithinDocLimit(label: string, payload: Record<string, unknown>): void {
  const sizeBytes = new TextEncoder().encode(JSON.stringify(payload)).length;
  if (sizeBytes > MAX_DOC_BYTES) {
    throw new Error(
      `${label} is too large (${Math.round(sizeBytes / 1024)}KB). Use smaller images or ./assets/ paths.`
    );
  }
}

function buildSectionPayload(
  sectionId: PortfolioSectionId,
  config: PortfolioConfigShape,
  publishedWriting: ThoughtEntry[],
  uid: string
): Record<string, unknown> {
  const baseMeta = {
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };

  switch (sectionId) {
    case 'instagram':
      return {
        username: String(config.instagram?.username || '@YOUR_USERNAME').slice(0, 120),
        url: String(config.instagram?.url || '').slice(0, 500),
        profileImage: String(config.instagram?.profileImage || '').slice(0, 700000),
        ...baseMeta,
      };
    case 'poster':
      return {
        posterImage: String(config.posterImage || '').slice(0, 750000),
        ...baseMeta,
      };
    case 'books':
      return {
        items: Array.isArray(config.books) ? config.books.slice(0, 100) : [],
        ...baseMeta,
      };
    case 'projects':
      return {
        items: Array.isArray(config.projects) ? config.projects.slice(0, 50) : [],
        ...baseMeta,
      };
    case 'artwork':
      return {
        digital: Array.isArray(config.artwork?.digital) ? config.artwork.digital.slice(0, 100) : [],
        traditional: Array.isArray(config.artwork?.traditional)
          ? config.artwork.traditional.slice(0, 100)
          : [],
        sketches: Array.isArray(config.artwork?.sketches) ? config.artwork.sketches.slice(0, 100) : [],
        unfinished: Array.isArray(config.artwork?.unfinished)
          ? config.artwork.unfinished.slice(0, 100)
          : [],
        experiments: Array.isArray(config.artwork?.experiments)
          ? config.artwork.experiments.slice(0, 100)
          : [],
        ...baseMeta,
      };
    case 'photos':
      return {
        items: Array.isArray(config.photos) ? config.photos.slice(0, 120) : [],
        ...baseMeta,
      };
    case 'music':
      return {
        items: Array.isArray(config.music) ? config.music.slice(0, 50) : [],
        ...baseMeta,
      };
    case 'comfortZone':
      return {
        items: Array.isArray(config.comfortZone) ? config.comfortZone.slice(0, 50) : [],
        ...baseMeta,
      };
    case 'secrets':
      return {
        secretMessages: Array.isArray(config.secrets?.secretMessages)
          ? config.secrets.secretMessages.slice(0, 100)
          : [],
        achievements: Array.isArray(config.secrets?.achievements)
          ? config.secrets.achievements.slice(0, 100)
          : [],
        hiddenPages: Array.isArray(config.secrets?.hiddenPages)
          ? config.secrets.hiddenPages.slice(0, 50)
          : [],
        ...baseMeta,
      };
    case 'writing':
      return {
        items: Array.isArray(publishedWriting)
          ? publishedWriting.filter((e) => !e.isDraft).slice(0, 200)
          : [],
        ...baseMeta,
      };
  }
}

export async function loadPublishedPortfolio(): Promise<{
  partialConfig: Partial<PortfolioConfigShape>;
  publishedWriting: ThoughtEntry[] | null;
}> {
  const partialConfig: Partial<PortfolioConfigShape> = {};
  let publishedWriting: ThoughtEntry[] | null = null;

  await Promise.all(
    PORTFOLIO_SECTIONS.map(async (sectionId) => {
      const path = `portfolio/${sectionId}`;
      try {
        const snap = await getDoc(doc(db, 'portfolio', sectionId));
        if (!snap.exists()) return;
        const data = snap.data();
        switch (sectionId) {
          case 'instagram':
            partialConfig.instagram = {
              username: String(data.username || '@YOUR_USERNAME'),
              url: String(data.url || ''),
              profileImage: String(data.profileImage || ''),
            };
            break;
          case 'poster':
            partialConfig.posterImage = String(data.posterImage || '');
            break;
          case 'books':
            if (Array.isArray(data.items)) partialConfig.books = data.items;
            break;
          case 'projects':
            if (Array.isArray(data.items)) partialConfig.projects = data.items;
            break;
          case 'artwork':
            partialConfig.artwork = {
              digital: Array.isArray(data.digital) ? data.digital : [],
              traditional: Array.isArray(data.traditional) ? data.traditional : [],
              sketches: Array.isArray(data.sketches) ? data.sketches : [],
              unfinished: Array.isArray(data.unfinished) ? data.unfinished : [],
              experiments: Array.isArray(data.experiments) ? data.experiments : [],
            };
            break;
          case 'photos':
            if (Array.isArray(data.items)) partialConfig.photos = data.items;
            break;
          case 'music':
            if (Array.isArray(data.items)) partialConfig.music = data.items;
            break;
          case 'comfortZone':
            if (Array.isArray(data.items)) partialConfig.comfortZone = data.items;
            break;
          case 'secrets':
            partialConfig.secrets = {
              secretMessages: Array.isArray(data.secretMessages) ? data.secretMessages : [],
              achievements: Array.isArray(data.achievements) ? data.achievements : [],
              hiddenPages: Array.isArray(data.hiddenPages) ? data.hiddenPages : [],
            };
            break;
          case 'writing':
            if (Array.isArray(data.items)) {
              publishedWriting = data.items.filter((item: ThoughtEntry) => !item?.isDraft);
            }
            break;
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
          handleFirestoreError(err, OperationType.GET, path);
        }
      }
    })
  );

  return { partialConfig, publishedWriting };
}

export async function loadOwnerDrafts(): Promise<ThoughtEntry[]> {
  if (!checkIsOwnerUser(auth.currentUser)) {
    return [];
  }
  const path = 'owner_private/drafts';
  try {
    const snap = await getDoc(doc(db, 'owner_private', 'drafts'));
    if (!snap.exists()) return [];
    const data = snap.data();
    return Array.isArray(data.items) ? (data.items as ThoughtEntry[]) : [];
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function savePortfolioSection(
  sectionId: PortfolioSectionId,
  config: PortfolioConfigShape,
  publishedWriting: ThoughtEntry[] = []
): Promise<void> {
  const user = auth.currentUser;
  if (!checkIsOwnerUser(user) || !user) {
    throw new Error('Owner authentication required.');
  }

  const payload = buildSectionPayload(sectionId, config, publishedWriting, user.uid);
  const checkCopy = { ...payload, updatedAt: 'serverTimestamp' };
  assertWithinDocLimit(sectionId, checkCopy);

  const path = `portfolio/${sectionId}`;
  try {
    await setDoc(doc(db, 'portfolio', sectionId), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveOwnerDrafts(drafts: ThoughtEntry[]): Promise<void> {
  const user = auth.currentUser;
  if (!checkIsOwnerUser(user) || !user) {
    throw new Error('Owner authentication required.');
  }

  const cleanDrafts = Array.isArray(drafts) ? drafts.slice(0, 200) : [];
  const payload = {
    items: cleanDrafts,
    updatedAt: serverTimestamp(),
    updatedBy: user.uid,
  };
  assertWithinDocLimit('drafts', { ...payload, updatedAt: 'serverTimestamp' });

  const path = 'owner_private/drafts';
  try {
    await setDoc(doc(db, 'owner_private', 'drafts'), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function saveAllPortfolioSections(
  config: PortfolioConfigShape,
  allThoughts: ThoughtEntry[]
): Promise<void> {
  const user = auth.currentUser;
  if (!checkIsOwnerUser(user) || !user) {
    throw new Error('Owner authentication required.');
  }
  const published = allThoughts.filter((t) => !t.isDraft);
  const drafts = allThoughts.filter((t) => Boolean(t.isDraft));

  for (const sectionId of PORTFOLIO_SECTIONS) {
    await savePortfolioSection(sectionId, config, published);
  }
  await saveOwnerDrafts(drafts);
}

interface BridgeState {
  ready: boolean;
  isOwner: boolean;
  email: string | null;
  lastError: string | null;
  loadedPortfolio: {
    partialConfig: Partial<PortfolioConfigShape>;
    publishedWriting: ThoughtEntry[] | null;
  } | null;
  loadedDrafts: ThoughtEntry[];
}

const bridgeState: BridgeState = {
  ready: false,
  isOwner: false,
  email: null,
  lastError: null,
  loadedPortfolio: null,
  loadedDrafts: [],
};

function emitBridgeEvent(name: string, detail: unknown): void {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

async function refreshFromFirestore(): Promise<void> {
  try {
    const loaded = await loadPublishedPortfolio();
    bridgeState.loadedPortfolio = loaded;
    emitBridgeEvent('el-portfolio-loaded', loaded);
  } catch (err) {
    console.error('Could not load published portfolio:', err);
  }

  if (bridgeState.isOwner) {
    try {
      const drafts = await loadOwnerDrafts();
      bridgeState.loadedDrafts = drafts;
      emitBridgeEvent('el-owner-drafts-loaded', drafts);
    } catch (err) {
      console.error('Could not load owner drafts:', err);
    }
  } else {
    bridgeState.loadedDrafts = [];
    emitBridgeEvent('el-owner-drafts-loaded', []);
  }
}

onAuthStateChanged(auth, async (user) => {
  if (user && !checkIsOwnerUser(user)) {
    const rejectedEmail = user.email || 'this account';
    await signOut(auth);
    bridgeState.isOwner = false;
    bridgeState.email = null;
    bridgeState.ready = true;
    emitBridgeEvent('el-auth-rejected', { email: rejectedEmail });
    emitBridgeEvent('el-auth-changed', {
      ready: true,
      isOwner: false,
      email: null,
    });
    return;
  }

  bridgeState.isOwner = checkIsOwnerUser(user);
  bridgeState.email = user?.email || null;
  bridgeState.ready = true;

  emitBridgeEvent('el-auth-changed', {
    ready: true,
    isOwner: bridgeState.isOwner,
    email: bridgeState.email,
  });

  if (bridgeState.isOwner) {
    try {
      const drafts = await loadOwnerDrafts();
      bridgeState.loadedDrafts = drafts;
      emitBridgeEvent('el-owner-drafts-loaded', drafts);
    } catch (err) {
      console.error('Could not load owner drafts:', err);
    }
  } else {
    bridgeState.loadedDrafts = [];
    emitBridgeEvent('el-owner-drafts-loaded', []);
  }
});

// Immediately load public Visitor Mode data on startup
void refreshFromFirestore();

async function signInOwner(): Promise<{ ok: boolean; reason?: string; email?: string }> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    const cred = await signInWithPopup(auth, provider);
    if (!checkIsOwnerUser(cred.user)) {
      const attemptedEmail = cred.user.email || 'that account';
      await signOut(auth);
      return { ok: false, reason: 'not_owner', email: attemptedEmail };
    }
    return { ok: true, email: cred.user.email || OWNER_EMAIL };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return { ok: false, reason: 'cancelled' };
    }
    const msg = err instanceof Error ? err.message : 'Sign-in failed.';
    return { ok: false, reason: msg };
  }
}

async function signOutOwner(): Promise<void> {
  await signOut(auth);
}

declare global {
  interface Window {
    __EL_FIREBASE_BRIDGE__?: {
      ownerEmail: string;
      getState: () => BridgeState;
      isOwner: () => boolean;
      signInOwner: typeof signInOwner;
      signOutOwner: typeof signOutOwner;
      reloadPortfolio: typeof refreshFromFirestore;
      saveSection: typeof savePortfolioSection;
      saveAllSections: typeof saveAllPortfolioSections;
      saveDrafts: typeof saveOwnerDrafts;
    };
  }
}

window.__EL_FIREBASE_BRIDGE__ = {
  ownerEmail: OWNER_EMAIL,
  getState: () => bridgeState,
  isOwner: () => bridgeState.isOwner && checkIsOwnerUser(auth.currentUser),
  signInOwner,
  signOutOwner,
  reloadPortfolio: refreshFromFirestore,
  saveSection: savePortfolioSection,
  saveAllSections: saveAllPortfolioSections,
  saveDrafts: saveOwnerDrafts,
};
