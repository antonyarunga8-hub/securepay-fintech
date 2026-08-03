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
    throw new Error(
      'Missing Firebase Admin credentials. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, ' +
      'and FIREBASE_PRIVATE_KEY in your Vercel project environment variables.'
    );
  }

  // Vercel sometimes stores the key with literal \n sequences instead of real newlines.
  privateKey = privateKey.replace(/\\n/g, '\n');

  return { projectId, clientEmail, privateKey };
}

if (!admin.apps.length) {
  const { projectId, clientEmail, privateKey } = getServiceAccount();
  admin.initializeApp({
    credential: admin.credential.cert({ projectId, clientEmail, privateKey })
  });
}

const db = admin.firestore();

module.exports = { admin, db };
