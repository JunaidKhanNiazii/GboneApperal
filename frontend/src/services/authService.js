// D:\ecommerence ashia\project1\frontend\src\services\authService.js
import { auth, provider, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

// Admin credentials from environment variables
const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

// Sign Up (Default role: 'user')
export const signUpUser = async (firstName, lastName, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Determine role based on email
    const role = email === ADMIN_EMAIL ? 'admin' : 'user';

    // Save user data in Firestore with role
    await setDoc(doc(db, "users", user.uid), {
      firstName,
      lastName,
      email,
      role,
      createdAt: new Date(),
    });

    return { user, role };
  } catch (error) {
    console.error("Error signing up:", error);
    throw error;
  }
};

// Sign In with role check
export const signInUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Get user role from Firestore
    const userDoc = await getDoc(doc(db, "users", user.uid));
    const userData = userDoc.data();

    return { user, role: userData?.role || 'user' };
  } catch (error) {
    console.error("Error signing in:", error);
    throw error;
  }
};

// Google Sign-In
export const googleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Check if user exists
    const userDoc = await getDoc(doc(db, "users", user.uid));

    if (!userDoc.exists()) {
      // Determine role based on email
      const role = user.email === ADMIN_EMAIL ? 'admin' : 'user';

      // New user - save to Firestore with role
      await setDoc(doc(db, "users", user.uid), {
        firstName: user.displayName?.split(" ")[0] || "",
        lastName: user.displayName?.split(" ")[1] || "",
        email: user.email,
        role,
        createdAt: new Date(),
      });

      return { user, role };
    } else {
      // Existing user - return their role
      const userData = userDoc.data();
      return { user, role: userData.role };
    }
  } catch (error) {
    console.error("Error with Google sign-in:", error);
    throw error;
  }
};

// Sign Out
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    console.error("Error signing out:", error);
    throw error;
  }
};

// Get current user role
export const getCurrentUserRole = async (user) => {
  if (!user) return null;

  try {
    const userDoc = await getDoc(doc(db, "users", user.uid));
    return userDoc.exists() ? userDoc.data().role : null;
  } catch (error) {
    console.error("Error getting user role:", error);
    return null;
  }
};

// Check if user is admin
export const isAdmin = async (user) => {
  if (!user) return false;
  const role = await getCurrentUserRole(user);
  return role === 'admin';
};

// Check if user is employee
export const isEmployee = async (user) => {
  if (!user) return false;
  const role = await getCurrentUserRole(user);
  return role === 'employee' || role === 'admin'; // Admins can access employee features
};

// Password Reset
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true, message: 'Password reset email sent successfully' };
  } catch (error) {
    let errorMessage = 'Failed to send password reset email. ';

    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage += 'No user found with this email address.';
        break;
      case 'auth/invalid-email':
        errorMessage += 'The email address is not valid.';
        break;
      case 'auth/too-many-requests':
        errorMessage += 'Too many attempts. Please try again later.';
        break;
      default:
        errorMessage += error.message;
    }

    throw new Error(errorMessage);
  }
};