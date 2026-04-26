import { Image, Text, View, StyleSheet } from "react-native";

const Index = () => {
    const BioKyanka = {
        name: "Kyanka",
        age: 17,
        hobbies: ["Coding", "Gaming", "Cooking"],
        profilePicture: "https://image.idntimes.com/post/20230131/279206728-1116961205704374-333369449076965376-n-64fb00d2fa1538c580941c6e584d0807.jpg"
    };

    const BioMartin = {
        name: "Martin",
        age: 18,
        hobbies: ["Traveling", "Photography", "Music"],
        profilePicture: "https://sastrapapua.com/wp-content/uploads/2025/10/suku-dani-1-1024x683.webp"
    };

    const BioRofii = {
        name: "Rofii",
        age: 16,
        hobbies: ["Drawing", "Sports", "Reading"],
        profilePicture: "https://i.pinimg.com/originals/d9/ff/74/d9ff749968499406215d324fb887bdd2.jpg"
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Image source={{ uri: BioKyanka.profilePicture }} style={styles.image} />
                <Text style={styles.name}>{BioKyanka.name}</Text>
                <Text>Age: {BioKyanka.age}</Text>
                <Text>Hobbies: {BioKyanka.hobbies.join(", ")}</Text>
            </View>

            <View style={styles.card}>
                <Image source={{ uri: BioMartin.profilePicture }} style={styles.image} />
                <Text style={styles.name}>{BioMartin.name}</Text>
                <Text>Age: {BioMartin.age}</Text>
                <Text>Hobbies: {BioMartin.hobbies.join(", ")}</Text>
            </View>

            <View style={styles.card}>
                <Image source={{ uri: BioRofii.profilePicture }} style={styles.image} />
                <Text style={styles.name}>{BioRofii.name}</Text>
                <Text>Age: {BioRofii.age}</Text>
                <Text>Hobbies: {BioRofii.hobbies.join(", ")}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f2f2f2",
    },
    card: {
        width: 250,
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 15,
        marginBottom: 20,
        alignItems: "center",
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 10,
    },
    name: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5,
    },
});

export default Index;
