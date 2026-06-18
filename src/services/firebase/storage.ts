import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { storage } from './config';

/**
 * Upload a local file (fetched as a Blob) to Cloud Storage and return its
 * download URL. Paths should be scoped per production, e.g.
 * `productions/{productionId}/release-forms/{subjectId}.pdf`.
 */
export async function uploadFile(path: string, localUri: string): Promise<string> {
  const response = await fetch(localUri);
  const blob = await response.blob();
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, blob);
  return getDownloadURL(storageRef);
}

export async function getFileUrl(path: string): Promise<string> {
  return getDownloadURL(ref(storage, path));
}

export async function deleteFile(path: string): Promise<void> {
  await deleteObject(ref(storage, path));
}
