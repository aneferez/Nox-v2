import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase";

export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, provider);
  return result.user;
};

export const logout = async () => {
  await signOut(auth);
};