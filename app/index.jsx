import { useRouter } from "expo-router";
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Colors from "../constant/Colors";

export default function Index() {
  const router = useRouter();
  const screenWidth = Dimensions.get("window").width;

  return (
    <View style={{ flex: 1, backgroundColor: Colors.WHITE }}>
      <Image
        source={require("../assets/images/text-logo.png")}
        style={{
          width: '100%',
          height: 300,
          marginTop: 40,
        }}
      />

      <View
        style={{
          backgroundColor: Colors.PRIMARY,
          height: '100%',
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
        }}
      >
        <Text style={styles.title}>Chào mừng bạn đến với RiceDoctor</Text>

        <Text style={styles.description}>
          RiceDoctor là ứng dụng chẩn đoán bệnh về lúa sử dụng trí tuệ nhân tạo (AI) giúp nông dân phát hiện và quản lý các bệnh trên cây lúa một cách hiệu quả.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            console.log("Button pressed");
            router.push('/auth/signUp');
          }}
        >
          <Text style={[styles.buttonText, { color: Colors.PRIMARY }]}>Bắt đầu nào!</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            console.log("Button pressed");
            router.push('/auth/signIn');
          }}
          style={[
            styles.button,
            {
              backgroundColor: Colors.PRIMARY,
              borderWidth: 1,
              borderColor: Colors.WHITE,
            },
          ]}
        >
          <Text style={[styles.buttonText, { color: Colors.WHITE }]}>Bạn đã có tài khoản chưa?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: Colors.WHITE,
    paddingTop: 20,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: Colors.WHITE,
    marginTop: 20,
    marginHorizontal: 20,
  },
  button: {
    padding: 15,
    backgroundColor: Colors.WHITE,
    marginTop: 20,
    marginHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: Colors.BLACK,
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
});