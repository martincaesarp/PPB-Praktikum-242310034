import { Image, StyleSheet, Text, TextInput, View } from "react-native";
import { TouchableOpacity } from "react-native";

const Index = () => {
  const biodata = {
    nama: "Anton Sukamto",
    nim: "20200101",
    alamat: "Bogor",
    email: "anton@gmail.com",
    nomor_telepon: "0856712283",
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../../assets/avatar/avatar.jpg")}
        style={styles.headers.img}
      />

      <Text style={styles.headers.title}>Biodata</Text>
      <Text style={styles.headers.subtitle}>Data Diri Mahasiswa</Text>

      <Text style={{ marginTop: 20, fontSize: 18, fontWeight: "bold" }}>
        Informasi Pribadi
      </Text>

      <Text>Nama: {biodata.nama}</Text>
      <Text>NIM: {biodata.nim}</Text>
      <Text>Alamat: {biodata.alamat}</Text>
      <Text>Email: {biodata.email}</Text>
      <Text>No HP: {biodata.nomor_telepon}</Text>

    <View style={styles.identity.container}>
        <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>Phone</Text>
          <TextInput
            value={biodata.nomor_telepon}
            style={styles.identity.input_text}
          />
        </View>

    <View style={styles.identity.card_input}>
          <Text style={styles.identity.title}>Email</Text>
          <TextInput value={biodata.email} style={styles.identity.input_text} /></View>
    </View>

    <View style={{ marginTop: 15 }}>
        <TouchableOpacity style={styles.identity.button}>
        <Text style={styles.identity.button_text}>save</Text>
        </TouchableOpacity>
    </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },

  headers: {
    title: {
      fontWeight: "bold",
      fontSize: 30,
    },
    subtitle: {
      fontWeight: "bold",
      fontSize: 18,
      color: "red",
      marginBottom: 10,
    },
    img: {
      width: 150,
      height: 150,
      borderRadius: 100,
      borderColor: "black",
      borderWidth: 3,
      marginBottom: 10,
    },
  },

  identity: {
    container: {
      alignSelf: "stretch",
      padding: 15,
      marginTop: 20,
    },
    card_input: {
      borderWidth: 1,
      borderColor: "#9b9d9f",
      borderRadius: 10,
      paddingHorizontal: 10,
      paddingVertical: 8,
      marginBottom: 10,
    },
    title: {
      color: "#9b9d9f",
      fontSize: 14,
    },
    input_text: {
      color: "#000",
      fontSize: 16,
    },
  },
});

export default Index;
