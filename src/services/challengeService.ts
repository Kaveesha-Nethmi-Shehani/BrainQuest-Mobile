import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from 'firebase/firestore';

import { db } from './firebaseConfig';

import {
  BrainChallenge,
  ChallengeType,
  DifficultyLevel,
} from '../types/BrainChallenge';

const challengesCollection = collection(db, 'challenges');

// CREATE
export const addChallenge = async (challenge: BrainChallenge) => {
  try {
    const { id, ...challengeData } = challenge;

    const docRef = await addDoc(
      challengesCollection,
      challengeData
    );

    return docRef.id;
  } catch (error) {
    console.error('Error adding challenge:', error);
    throw error;
  }
};

// READ ALL
export const getAllChallenges = async () => {
  try {
    const snapshot = await getDocs(challengesCollection);

    return snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    })) as BrainChallenge[];

  } catch (error) {
    console.error('Error getting challenges:', error);
    throw error;
  }
};

// READ BY GAME TYPE AND DIFFICULTY
export const getChallengesByType = async (
  type: ChallengeType,
  difficulty: DifficultyLevel
) => {
  try {
    const q = query(
      challengesCollection,
      where('type', '==', type),
      where('difficulty', '==', difficulty),
      where('isActive', '==', true)
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    })) as BrainChallenge[];

  } catch (error) {
    console.error('Error getting challenges:', error);
    throw error;
  }
};

// UPDATE
export const updateChallenge = async (
  id: string,
  updatedData: Partial<BrainChallenge>
) => {
  try {
    const challengeRef = doc(db, 'challenges', id);

    await updateDoc(challengeRef, updatedData);

  } catch (error) {
    console.error('Error updating challenge:', error);
    throw error;
  }
};

// DELETE
export const deleteChallenge = async (id: string) => {
  try {
    const challengeRef = doc(db, 'challenges', id);

    await deleteDoc(challengeRef);

  } catch (error) {
    console.error('Error deleting challenge:', error);
    throw error;
  }
};