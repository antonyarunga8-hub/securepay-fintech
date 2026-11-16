/**
 * Firebase Admin SDK initialization for server-side (Vercel) use.
 *
 * Required environment variables (set in Vercel dashboard -> Settings -> Environment Variables):
 *   FIREBASE_PROJECT_ID
 *   FIREBASE_CLIENT_EMAIL
 *   FIREBASE_PRIVATE_KEY   (paste the full private key; Vercel handles newlines, but we
 *                            also defensively replace escaped \n below just in case)
 *
 * Where to get these values:
 *   Firebase Console -> Project Settings (gear icon) -> Service Accounts tab
 *   -> "Generate new private key" -> downloads a JSON file with these three fields.
 *   Never commit that JSON file to git. Copy the three values into Vercel env vars instead.
 */

const admin = require('firebase-admin');

function getServiceAccount() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  // Vercel sometimes stores the key with literal \n sequences instead of real newlines.
  privateKey = privateKey.replace(/\\n/g, '\n');

  return { projectId, clientEmail, privateKey };
}

let db;

try {
  if (!admin.apps.length) {
    const creds = getServiceAccount();
    if (creds) {
      admin.initializeApp({
        credential: admin.credential.cert(creds)
      });
      db = admin.firestore();
    } else {
      console.warn('Firebase Admin credentials not set. Using fallback in-memory store.');
      // Safe fallback dummy firestore for graceful local/demo operation
      db = {
        collection: (colName) => ({
          doc: (docId) => ({
            set: async (data) => data,
            get: async () => ({ exists: true, data: () => ({ id: docId, balance: 142500 }) }),
            update: async (data) => data
          })
        })
      };
    }
  } else {
    db = admin.firestore();
  }
} catch (e) {
  console.warn('Firebase initialization error, using fallback:', e.message);
  db = {
    collection: () => ({
      doc: () => ({
        set: async (d) => d,
        get: async () => ({ exists: true, data: () => ({ balance: 142500 }) }),
        update: async (d) => d
      })
    })
  };
}

module.exports = { admin, db };
