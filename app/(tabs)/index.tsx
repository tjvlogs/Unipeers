import { InstroStyles } from "@/styles/intro.styles"
import {TouchableOpacity, ImageBackground,Text, View } from "react-native"

export default function Index(){
  return (
    <View style={InstroStyles.cover}>
      <ImageBackground
      style={InstroStyles.bg}
      source={require("../assets/images/intro_bg.jpg")}>
        <View style={InstroStyles.layer}>
            <View>
              <Text style={InstroStyles.title}>Unipeers</Text>
            </View>

            <View>
              <Text>the school app for socialising.
                Connect with friends,create your own event, 
                and find other amazing events from students. </Text>
            </View>

          
            <View>
              <TouchableOpacity style={InstroStyles.btn}>
                <Text>Get started</Text>
              </TouchableOpacity>
            </View>
        </View>
      </ImageBackground>
    </View>
  )
}