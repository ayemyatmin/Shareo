import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>

      <Text style={styles.loginText}>Shareo</Text>
      <View style={styles.email}>
        <Text style={styles.isolatedText}>Email</Text>
        <TextInput
          style = {styles.emailInput}
          placeholder="Email"
        />
      </View>

      <View style={styles.password}>
        <Text style={styles.isolatedText}>Password</Text>
        <TextInput
          style = {styles.passwordInput}
          placeholder="Password"
        />
      </View>
      <Pressable
        style={({ pressed }) => [
          styles.loginButton,
          pressed && styles.pressed
        ]}
      >
        <Text>LOGIN</Text>
      </Pressable>
    </View>

    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Roboto",
  },
  emailInput: { 
    height: 40, 
    borderColor: 'gray', 
    borderWidth: 1, 
    padding: 10,
    marginLeft: 24, //Need this to align the texts
    borderRadius: 20
  },
  passwordInput: { 
    height: 40, 
    borderColor: 'gray', 
    borderWidth: 1, 
    padding: 10,
    borderRadius: 20
  },
  email: {
    flexDirection: "row",
    alignItems: "center",
    margin: 12
  },
  password: {
    flexDirection: "row",
    alignItems: "center",
    margin: 12
  },
  isolatedText: {
    margin: 12
  },
  loginText: {
    fontSize: 30,
    fontFamily: "Roboto",
    marginBottom: 20
  },
  loginButton: {
    fontFamily: "Roboto",
    marginTop: 12,
    backgroundColor: '#1586ff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  pressed: {
    opacity: 0.7,
  },
});
