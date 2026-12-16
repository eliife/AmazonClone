import { fetchSignInMethodsForEmail } from 'firebase/auth';
import { auth } from './firebase';

export async function emailHasAccount(email: string): Promise<boolean | null> {
  try {
    const methods = await fetchSignInMethodsForEmail(auth, email.trim());
    return methods.length > 0;
  } catch {
    return null;
  }
}