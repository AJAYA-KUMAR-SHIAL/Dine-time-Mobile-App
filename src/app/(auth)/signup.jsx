
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import logo from "../../../assets/images/dinetimelogo.png"
import frame from "../../../assets/images/Frame.png"
import { useRouter } from "expo-router";
import { Formik } from 'formik';
import validationSchema from '../../../utilities/authShema'

const Signup = () => {
  const router = useRouter();

  const handleSignup = ()=>{

  }

  return (
    <SafeAreaView className="bg-[#2b2b2b] flex-1">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="m-2 flex items-center justify-center">
          <Image source={logo} style={{ width: 200, height: 100 }} />

          <View>
            <Text className="text-white text-2xl text-center font-bold mb-4">
              Welcome to DineTime!
            </Text>
          </View>

          <View className="w-5/6">
          <Formik initialValues={{ email: '', password: '', name:'' }} validationSchema={validationSchema} onSubmit={handleSignup}>
            {({ handleChange, handleBlur, values, errors, touched , handleSubmit}) => (
                <View className='w-full'>

                     <Text className='text-[#f49b33] mt-2 mb-2 font-semibold'>Name:</Text>
                    <TextInput
                        className="bg-[#3a3a3a] text-white placeholder:text-gray-500 border border-[#f49b33] rounded-lg p-2"
                        placeholder="Enter your name"
                        onChangeText={handleChange('name')}
                        onBlur={handleBlur('name')}
                        value={values.name}
                        keyboardType="name-address"
                    />
                    {errors.name && touched.name && (
                        <Text className="text-red-500 mb-2">{errors.name}</Text>
                    )}

                    <Text className='text-[#f49b33] mt-2 mb-2 font-semibold'>Email:</Text>
                    <TextInput
                        className="bg-[#3a3a3a] text-white placeholder:text-gray-500 border border-[#f49b33] rounded-lg p-2"
                        placeholder="Enter your email"
                        onChangeText={handleChange('email')}
                        onBlur={handleBlur('email')}
                        value={values.email}
                        keyboardType="email-address"
                    />
                    {errors.email && touched.email && (
                        <Text className="text-red-500 mb-2">{errors.email}</Text>
                    )}
                    <Text className='text-[#f49b33] mt-2 mb-2 font-semibold'>Password:</Text>
                    <TextInput
                        className="bg-[#3a3a3a] text-white placeholder:text-gray-500 border border-[#f49b33] rounded-lg p-2"
                        placeholder="Enter a password"
                        onChangeText={handleChange('password')}
                        onBlur={handleBlur('password')}
                        value={values.password}
                        secureTextEntry
                    />
                    {errors.password && touched.password && (
                        <Text className="text-red-500 mb-2">{errors.password}</Text>
                    )}

                     <TouchableOpacity
              className="bg-[#f49b33] flex items-center p-4 rounded-lg mb-4 mt-7"
              onPress={handleSubmit}
            >
              <Text className="text-black font-semibold text-xl">
                Sign up
              </Text>
            </TouchableOpacity>

                </View>
            )}
            

          </Formik>

          <View>
             <TouchableOpacity
            className="flex flex-row items-center justify-center gap-2"
            onPress={() => router.push("/signin")}
          >
            <Text className="text-white">
              Already a user?
            </Text>

            <Text className="text-[#f49b33] font-semibold underline">
              Sign in
            </Text>
          </TouchableOpacity>
          </View>

           <View className="flex-row items-center justify-center py-2 ">
                      <View className="bg-[#f49b33] w-24 h-0.5" />
          
                      <Text className="text-white mx-3 font-semibold">
                        or
                      </Text>
          
                      <View className="bg-[#f49b33] w-24 h-0.5" />
                    </View>
                      <TouchableOpacity
                      className="flex flex-row items-center justify-center gap-2 mt-2"
                      onPress={() => router.push("/home")}
                    >
                      <Text className="text-white">
                        login as a{' '}
                      </Text>
          
                      <Text className="text-[#f49b33] font-semibold underline">
                        Guest User
                      </Text>
                    </TouchableOpacity>

           
          </View>
           
          
        </View>

        <View className="flex-1">
          <Image
            source={frame}
            className="w-full h-full"
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Signup
