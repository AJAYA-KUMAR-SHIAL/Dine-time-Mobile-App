import { ActivityIndicator, FlatList, Image, ImageBackground, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import logo from "../../../assets/images/dinetimelogo.png"
import homebanner from "../../../assets/images/homeBanner.png"
import { BlurView } from 'expo-blur'
import { restaurants } from '../../../store/resaurant'
import uploadData from '../../../config/bulkupload'

const home = () => {

//   useEffect(() =>{
// uploadData()
//   },[]
// )
  const data = restaurants

 const renderItem = ({ item }) => (
  <TouchableOpacity className="max-h-64 max-w-xs p-4 flex justify-center rounded-md bg-[#5f5f5f] mx-4 ">
    <Image
      source={{ uri: item.image }}
      resizeMode="cover"
      className=" h-28 rounded-lg"
    />

    <Text className="text-white font-bold text-lg mt-2">
      {item.name}
    </Text>
    <Text className="text-white  text-base mt-2">
      {item.address}
    </Text>
    <Text className="text-white text-base mt-2">
      Open:{item.opening} - Closes:{item.closing}
    </Text>
  </TouchableOpacity>
)
  return (
    <SafeAreaView className=" bg-[#2b2b2b] flex-1" >
      {/* <StatusBar barStyle={'dark-content'} backgroundColor={'yellow'} /> */}

      <View className='flex items-center '>
        <View className='bg-[#5f5f5f] w-11/12 rounded-lg mt-5 pl-3 flex-row items-center justify-between'>
        <View className='flex flex-row items-center  '>
          <Text className='text-base font-bold text-white'>Welcome to {' '}</Text>
          <Image source={logo} className='h-24 w-24'/>
        </View>
        <Image 
        className='h-24 w-2/5 object-cover rounded-md '
         source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd89GstYB02euNpe1W_00r6b-_5mMVQfudIbjZoRk5-Q&s=10'}}
         resizeMode='cover'
         />
        

        </View>

      </View>

      <ScrollView className="flex-1" stickyHeaderIndices={[0]}>
         {/* stickyHeaderIndices are added to flatList and scrollView to fix that part at a position */}
  <ImageBackground
    source={homebanner}
    resizeMode="cover"
    className="w-full h-52 mb-4 justify-center items-center rounded-lg bg-[#2b2b2b]"
   
  >
   <BlurView intensity={Platform.OS === 'android' ? 80 : 50}
    className='w-full  shadow-lg'
    tint="dark" >
<Text className='text-white text-4xl font-bold text-center py-4 px-10'>
  DineTime is all yours
</Text>
   </BlurView>
  </ImageBackground>

  <View className='px-4 py-2'>
    <Text className='text-white font-semibold text-3xl'>
      Special Discount %
    </Text>
  </View>

  {data.length > 0 ? 
<FlatList
  data={data}
  renderItem={renderItem}
  horizontal
  contentContainerStyle={{padding:16}}
  showsHorizontalScrollIndicator={false}
  scrollEnabled={true}
  
  /> : <ActivityIndicator animating color={'#fb9b33'} />
}

  <View className='px-4 py-2'>
    <Text className='text-[#f49b33] font-semibold text-3xl'>
      Our Restaurants
    </Text>
  </View>

  {data.length > 0 ? 
<FlatList
  data={data}
  renderItem={renderItem}
  horizontal
  contentContainerStyle={{padding:16}}
  showsHorizontalScrollIndicator={false}
  scrollEnabled={true}
  
  /> : <ActivityIndicator animating color={'#fb9b33'} />
}


</ScrollView>


      
    </SafeAreaView>
  )
}

export default home

const styles = StyleSheet.create({})