import { db } from "./firebase";
import phones from "../data/phones";
import { doc, setDoc } from "firebase/firestore";

const uploadPhones = async () => {
  try {
    for (const phone of phones) {
      const { image, ...phoneData } = phone;
      await setDoc(doc(db, "products", phone.id.toString()), phoneData);
    }
    console.log("All phones uploaded successfully");
  } catch (error) {
    console.error(error);
  }
};

uploadPhones();