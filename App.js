import React, { useState } from "react";
import {
 SafeAreaView,
 StyleSheet,
 View,
 Text,
 Image,
 Button,
} from "react-native";
import { Picker } from "@react-native-picker/picker";


export default function App() {
 const [selectedDog, setSelectedDog] = useState("Select A Dog");
 const [selectedHours, setSelectedHours] = useState("Select Hours");
 const [selectedService, setSelectedService] = useState("Select A Service");
 const [selectedQuantity,setSelectedQuantity]= useState("Select Quantity");
 const [totalCost, setTotalCost] = useState(0);

 const calculateTotal = () => {
   let dogTotal=0;
   let serviceTotal=0;
   try {
     if(selectedDog != "Select A Dog" && selectedHours!= "Select Hours")
     {
       const dogPrice = parseInt(selectedDog.split("$")[1]);
       const hours = parseInt(selectedHours);
       dogTotal = dogPrice * hours;
     }
     if(selectedService!= "Select A Service" && selectedQuantity!= "Select Quantity")
     {
       const servicePrice = parseInt(selectedService.split("$")[1]);
       const quantity =parseInt(selectedQuantity);
       serviceTotal = servicePrice * quantity;
     }
     setTotalCost(dogTotal + serviceTotal);
   } catch {
     setTotalCost(0); // fallback in case of invalid selections
   }
 };
return (
   <SafeAreaView style={styles.container}>
     {/* Title : Task 1 */}
      <View style={styles.header}>
        <Text style={styles.headerText}> SDCS </Text>
        <Text style={styles.title}> Sigma Dog Care System</Text>
      </View>
      {/* Logo Images : Task 2 */}
      <View style={styles.logoRow}>
        <Image
            source={require('./assets/dog-icon-left.jpg')}
            style={styles.logo}
            resizeMode="contain"
          />
        <Image
            source={require('./assets/dog-icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Image
            source={require('./assets/dog-icon-right.png')}
            style={styles.logo}
            resizeMode="contain"
          />
      </View>
     {/* Dog Price + Hours Picker (Task 3) */}
     <View style={styles.row}>
       <Picker
         selectedValue={selectedDog}
         onValueChange={(itemValue) => setSelectedDog(itemValue)}
         style={styles.picker1}
       >
         <Picker.Item label="Select A Dog" value="Select A Dog" />
         <Picker.Item label="Finn - $15" value="Finn-$15" />
         <Picker.Item label="Bluey - $18" value="Bluey-$18" />
         <Picker.Item label="Tina - $17" value="Tina-$17" />
         <Picker.Item label="Alex - $23" value="Alex-$23" />
         <Picker.Item label="Bella - $18" value="Bella-$18" />
       </Picker>
       <Picker
         selectedValue={selectedHours}
         onValueChange={(itemValue) => setSelectedHours(itemValue)}
         style={styles.picker2}
       >
         <Picker.Item label="Select Hours" value="Select Hours" />
         <Picker.Item label="1 Hour" value="1" />
         <Picker.Item label="2 Hours" value="2" />
         <Picker.Item label="3 Hours" value="3" />
         <Picker.Item label="4 Hours" value="4" />
         <Picker.Item label="5 Hours" value="5" />
       </Picker>
     </View>
     <View style={styles.row}>
        {/* Service Cost + Quantity Picker (Task 4) */}
       <Picker
         selectedValue={selectedService}
         onValueChange={(itemValue) => setSelectedService(itemValue)}
         style={styles.picker3}
       >
         <Picker.Item label="Select A Service" value="Select A Service" />
         <Picker.Item label="Grooming - $20" value="Grooming-$20" />
         <Picker.Item label="Walking - $10" value="Walking-$10" />
         <Picker.Item label="Vet Check - $30" value="Vet Check-$30" />
         <Picker.Item label="Bath - $20" value="Bath-$20" />
         <Picker.Item label="Nail Trim - $10" value="Nail Trim-$10" />
       </Picker>
       <Picker
         selectedValue={selectedQuantity}
         onValueChange={(itemValue) => setSelectedQuantity(itemValue)}
         style={styles.picker4}
       >
         <Picker.Item label="Select Quantity" value="Select Quantity" />
         <Picker.Item label="1 " value="1" />
         <Picker.Item label="2" value="2" />
         <Picker.Item label="3" value="3" />
         <Picker.Item label="4" value="4" />
         <Picker.Item label="5" value="5" />
       </Picker>
     </View>
     
     {/* Calculate Button */}
     <View style={styles.buttonContainer}>
       <Button title="CALCULATE" onPress={calculateTotal}  color="#007BFF" />
     </View>

     {/* Display Total */}
     <View>
       <Text style={{textAlign:"center", fontSize:25}}> Total Cost: ${totalCost} </Text>
     </View>


     <View style={styles.footer}>
       <Text style={styles.footerText}>
         App developed by Bisma, Nisargi, Rudra & Ahsan
       </Text>
     </View>


   </SafeAreaView>
 );
}
const styles = StyleSheet.create({
 container: {
    flex:1,
    backgroundColor:"#fffff",
    paddingHorizontal:20,
    paddingTop:40,
    marginTop:10,
 },
 header:{
    alignItems:"center",
 },
 headerText:{
    marginTop:10,
    fontSize:35,
    color:"#800000",
    fontFamily:"Times New Roman",
    fontWeight:"bold",
    marginBottom:10,
  },
  title:{
    marginTop:-15,
    fontSize: 25,
    color:"#800000",
    fontFamily:"Times New Roman",
    fontStyle:"italic",
    marginBottom:10,
  },
  logoRow:{
    flexDirection:"row",
    justifyContent:"space-around",
    alignItems:"center",
    marginBottom:20,
  },
  logo:{
    width: 80,
    height:80,
    marginTop:-10,
  },
 row:{
   flexDirection: "row",
   justifyContent:"space-between",
   marginTop:-10,
   marginBottom:20,
 },
 buttonContainer:{
   marginTop :20,
   marginBottom:10,
 },
 picker1: {
 flex: 1,
 },
 picker2: {
 flex: 0.75,
 },
 picker3: {
 flex: 1,
 },
 picker4: {
 flex: 0.75,
 },
 footer: {
   marginTop: "auto",
   alignItems: "center",
 },
 footerText: {
   fontSize:15,
   color: "#555",
 },
});
