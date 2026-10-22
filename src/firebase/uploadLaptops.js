import { db } from "./firebase";
import laptops from "../data/laptops";
import { doc, setDoc } from "firebase/firestore";

const uploadLaptops = async () => {
  try {
    for (const laptop of laptops) {
      const { image, ...laptopData } = laptop;
      await setDoc(doc(db, "laptops", laptop.id.toString()), laptopData);
    }
    console.log("All laptops uploaded successfully");
  } catch (error) {
    console.error(error);
  }
};

uploadLaptops();