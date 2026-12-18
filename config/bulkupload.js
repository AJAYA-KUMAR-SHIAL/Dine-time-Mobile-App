import { collection, doc, setDoc } from "firebase/firestore";
// import { carouselImages } from "../store/resaurant";
import { slots } from "../store/resaurant";
import { db } from "./firebaseConfig";


// const restaurantData= carouselImages
const restaurantData= slots

const uploadData = async () =>{
    try{
        for(let i=0; i < restaurantData.length; i++){
            const restaurant = restaurantData[i]
            const docRef = doc(collection(db,"slots"),`slot_${i+1}`)
            await setDoc(docRef, restaurant)

        }
       console.log("Data uploaded");

    }
    catch (e){
console.log("Error during upload",e)
    }
}

export default uploadData;