
import { Text, View, TouchableOpacity, ScrollView, Image, StatusBar } from "react-native";
import "./global.css";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../../assets/images/dinetimelogo.png";
import frame from "../../assets/images/Frame.png";

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-[#2b2b2b]">
      {/* <StatusBar barStyle={'light-content'} backgroundColor={'yellow'} /> */}
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="m-2 flex items-center justify-center">

          <Image
            source={logo}
            style={{ width: 200, height: 200 }}
          />

          <View className="w-3/4">

            <TouchableOpacity
              className="bg-[#f49b33] flex items-center p-4 rounded-lg mb-4"
              onPress={() => router.push("/signup")}
            >
              <Text className="text-black font-semibold text-xl">
                Sign up
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-[#2b2b2b] border border-[#f49b33] flex items-center p-4 rounded-lg mb-4"
              onPress={() => router.push("/home")}
            >
              <Text className="text-white font-semibold text-xl">
                Guest User
              </Text>
            </TouchableOpacity>

          </View>

          {/* OR separator */}
          <View className="flex-row items-center justify-center my-5">
            <View className="bg-[#f49b33] w-24 h-0.5" />

            <Text className="text-white mx-3 font-semibold">
              or
            </Text>

            <View className="bg-[#f49b33] w-24 h-0.5" />
          </View>

          {/* Sign in */}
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

        {/* Bottom image */}
        <View className="flex-1">
          <Image
            source={frame}
            className="w-full h-full"
            resizeMode="contain"
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
