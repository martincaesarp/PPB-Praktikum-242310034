import { Image, ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Tugas3() {
  const personalData = {
    name: "Martin Caesar Partogi",
    nim: "242310034",
    address: "Kelurahan Bubulak, Kecematan Bogor Barat, Kota Bogor",
    email: "martincaesar98@gmail.com",
    phone : "08111111111",
    hobbies : [
      "Makan",
      "Tidur",
      "Nonton"
    ],
    education : {
      univ : "IBIK",
      major : "Teknologi Informasi",
      year : 2024
    },
    gender : "Laki-laki",
  };

  return (
    <ImageBackground
      source={require("../../../assets/avatar/image.png")}
      style={{flex: 1,}}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../../../assets/avatar/profile.png")}
        style={styles.img_avatar}
      />
      <Text style={styles.title}>{personalData.name}</Text>
      <Text style={styles.sub_title}>{personalData.nim}</Text>

      <View style={styles.identity.container}>
        <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>Phone</Text>
          <TextInput
            value={personalData.phone}
            style={styles.identity.input_text}
            autoFocus
            keyboardType="numeric"
          />
        </View>
      </View>
      <View style={styles.identity.container}>
        <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>Email</Text>
          <TextInput
            value={personalData.email}
            style={styles.identity.input_text}
            autoFocus
            keyboardType="numeric"
          />
        </View>
      </View>
      <View style={styles.identity.container}>
        <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>Hobbies</Text>
          <TextInput
            value={personalData.hobbies}
            style={styles.identity.input_text}
            autoFocus
          />
        </View>
      </View>
      <View style={styles.identity.container}>
        <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>University</Text>
          <TextInput
            value={`${personalData.education.univ} - ${personalData.education.major} - ${personalData.education.year}`}
            style={styles.identity.input_text}
            autoFocus
          />
        </View>
      </View>
      <View style={styles.identity.container}>
        <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>Gender</Text>
          <TextInput
            value={personalData.gender}
            style={styles.identity.input_text}
            autoFocus
          />
        </View>
      </View>
      <View style={styles.identity.container}>
        <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>Address</Text>
          <TextInput
            value={personalData.address}
            style={styles.identity.input_text}
            autoFocus
            keyboardType="numeric"
          />
        </View>
      </View>
      <View style={{marginTop : 10, width : "99%"}}>
        <TouchableOpacity
          style = {styles.identity.button}>
          <Text
            style = {styles.identity.button_text}>
            Save Changes
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#fff",
    alignItems: "center",
    justifyContent : "center",
    paddingHorizontal: 15,
  },
  img_avatar: {
    width: 150,
    height: 150,
    borderRadius: 100,
    marginTop : 50,
    borderColor: "#000000",
    borderWidth: 1,
    padding: 0,
    backgroundColor: "#f2f2f2",
    resizeMode: "cover"
  },
  title: {
    fontSize: 30,
    marginTop: 10,
    marginBottom: 5,
    fontWeight: "bold",
  },
  sub_title: {
    fontSize: 15,
    marginBottom: 5,
  },
  identity: {
    container : {
      alignSelf : "stretch",
      padding : 5,
      marginTop : 10,
    },
    card_input : {
      borderWidth : 1,
      borderColor : "#9b9d9f",
      borderRadius : 10,
      paddingHorizontal : 10,
      paddingVertical : 5,
      marginBottom : 5,
    },
    title : {
      fontSize : 16,
      color : "#9b9d9f",
      marginBottom : 0,
    },
    input_text : {
      color : "#000",
      fontSize : 16,
      padding : 0,
    },
    button : {
      alignSelf : "stretch",
      padding : 15,
      borderRadius : 10,
      backgroundColor : "#fdae05",
    },
    button_text : {
      color : "white",
      textAlign : "center",
      fontSize : 18,
      fontWeight : "600",
    },
  },
});
