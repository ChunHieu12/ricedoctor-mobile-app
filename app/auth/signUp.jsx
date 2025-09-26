import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useContext, useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from "../../config/firebaseConfig";
import Colors from '../../constant/Colors';
import { UserDetailContext } from "../../context/UserDetailContext";
export default function SignUp() {
    const router = useRouter();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { userDetail, setUserDetail } = useContext(UserDetailContext);
    const CreateNewAccount = () => {
        createUserWithEmailAndPassword(auth, email, password)
            .then(async (resp) => {
                const user = resp.user;
                console.log(user);
                await SaveUser(user);
            })
            .catch(e => {
                console.log(e.message);
            });
        // Firebase stuff
    }
    const SaveUser = async (user) => {
        const data = {
            name: fullName,
            email: email,
            member: false,
            uid: user?.uid,
        }
        await setDoc(doc(db, 'users', email), data);
        setUserDetail(data);
        //Navigate to new Screen
    }

    return (
        <View style={{
            display: 'flex',
            alignItems: 'center',
            paddingTop: 100,
            padding: 25,
            flex: 1,
            backgroundColor: Colors.WHITE
        }}>
            <Image source={require('./../../assets/images/logo2.png')}
                style={{
                    width: 180,
                    height: 180,
                    marginBottom: 20,
                }}
            />
            <Text style={{
                fontSize: 30,
                fontWeight: 'bold',

            }}>Tạo tài khoản mới!</Text>
            <TextInput placeholder='Full Name' onChangeText={(value) => setFullName(value)} style={styles.textInput} />
            <TextInput placeholder='Email' onChangeText={(value) => setEmail(value)} style={styles.textInput} />
            <TextInput placeholder='Password' onChangeText={(value) => setPassword(value)} secureTextEntry={true}
                style={styles.textInput} />

            <TouchableOpacity
                onPress={CreateNewAccount}
                style={{
                    padding: 15,
                    backgroundColor: Colors.PRIMARY,
                    width: '100%',
                    marginTop: 25,
                    borderRadius: 8,
                }}>
                <Text style={{
                    fontSize: 18,
                    color: Colors.WHITE,
                    textAlign: 'center',
                }}>Tạo tài khoản</Text>

            </TouchableOpacity>

            <View style={{
                display: 'flex',
                flexDirection: 'row',
                marginTop: 20,
                gap: 5,
            }}>
                <Text style={{
                    fontWeight: 'bold',
                }}>Ban đã có tài khoản?</Text>
                <Pressable
                    onPress={() => router.push('/auth/signIn')}
                >
                    <Text style={{
                        color: Colors.PRIMARY,
                        fontWeight: 'bold',
                    }}>Đăng nhập ngay!</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    textInput: {
        borderWidth: 1,
        width: '100%', // Sửa 'with' thành 'width'
        padding: 15,
        fontSize: 18,
        marginTop: 20,
        borderRadius: 8,
    }
});