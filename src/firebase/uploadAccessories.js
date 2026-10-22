import { db } from "./firebase";
import accessories from "../data/accessories";
import { doc, setDoc } from "firebase/firestore";

const uploadAccessories = async () => {
  try {
    for (const accessory of accessories) {
      const { image, ...accessoryData } = accessory;
      await setDoc(doc(db, "accessories", accessory.id.toString()), accessoryData);
    }
    console.log("All accessories uploaded successfully");
  } catch (error) {
    console.error(error);
  }
};

uploadAccessories();