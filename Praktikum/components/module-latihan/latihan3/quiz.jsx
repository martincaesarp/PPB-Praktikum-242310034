import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { Image, Text, TextInput, View, Alert } from "react-native";
import { TouchableOpacity } from "react-native";
import { ScrollView } from "react-native";

const Index = () => {
  // Data awal
  const biodata = {
    nama: "Anton Sukamto",
    nim: "20200101",
    alamat: "Bogor",
    email: "anton@gmail.com",
    nomor_telepon: "0856712283",
  };

  // State untuk masing-masing field
  const [nama, setNama] = useState(biodata.nama);
  const [nim, setNim] = useState(biodata.nim);
  const [alamat, setAlamat] = useState(biodata.alamat);
  const [email, setEmail] = useState(biodata.email);
  const [nomorTelepon, setNomorTelepon] = useState(biodata.nomor_telepon);

  const handleSave = () => {
    const dataBaru = { nama, nim, alamat, email, nomorTelepon };
    Alert.alert("Data Tersimpan", JSON.stringify(dataBaru, null, 2));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={require("../../../assets/avatar/avatar.jpg")}
        style={styles.headers.img}
      />

      <Text style={styles.headers.title}>Biodata</Text>
      <Text style={styles.headers.subtitle}>Data Diri Mahasiswa</Text>

      <Text>Nama: {nama}</Text>
      <Text>NIM: {nim}</Text>
      <Text>Alamat: {alamat}</Text>
      <Text>Email: {email}</Text>
      <Text>No HP: {nomorTelepon}</Text>

      <Text style={styles.sectionTitle}>Informasi Pribadi (Edit)</Text>

      <View style={styles.identity.card_input}>
        <Text style={styles.identity.title}>Nama</Text>
        <TextInput
          value={nama}
          onChangeText={setNama}
          style={styles.identity.input_text}
        />
      </View>

      <View style={styles.identity.card_input}>
        <Text style={styles.identity.title}>NIM</Text>
        <TextInput
          value={nim}
          onChangeText={setNim}
          style={styles.identity.input_text}
        />
      </View>

      <View style={styles.identity.card_input}>
        <Text style={styles.identity.title}>Alamat</Text>
        <TextInput
          value={alamat}
          onChangeText={setAlamat}
          style={styles.identity.input_text}
        />
      </View>

      <View style={styles.identity.card_input}>
        <Text style={styles.identity.title}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={styles.identity.input_text}
          keyboardType="email-address"
        />
      </View>

      <View style={styles.identity.card_input}>
        <Text style={styles.identity.title}>No HP</Text>
        <TextInput
          value={nomorTelepon}
          onChangeText={setNomorTelepon}
          style={styles.identity.input_text}
          keyboardType="phone-pad"
        />
      </View>

      <View style={{ marginTop: 20, marginBottom: 30 }}>
        <TouchableOpacity style={styles.identity.button} onPress={handleSave}>
          <Text style={styles.identity.button_text}>Save</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
    alignSelf: "flex-start",
    marginBottom: 10,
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
      width: "100%",
    },
    title: {
      color: "#9b9d9f",
      fontSize: 14,
    },
    input_text: {
      color: "#000",
      fontSize: 16,
      paddingVertical: 4,
    },
    button: {
      backgroundColor: "#007AFF",
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 10,
      alignItems: "center",
    },
    button_text: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
  },
});

export default Index;