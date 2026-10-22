import { db } from "./firebase";
import gaming from "../data/gaming";
import { doc, setDoc } from "firebase/firestore";

const uploadGaming = async () => {
  try {
    for (const game of gaming) {
      const { image, ...gameData } = game;
      await setDoc(doc(db, "gaming", game.id.toString()), gameData);
    }
    console.log("All games uploaded successfully");
  } catch (error) {
    console.error(error);
  }
};

uploadGaming();