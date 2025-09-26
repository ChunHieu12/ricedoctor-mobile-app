import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useContext, useState } from "react";
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native';
import { auth, db } from "../../config/firebaseConfig";
import Colors from '../../constant/Colors';
import { UserDetailContext } from "../../context/UserDetailContext";
export default function SignIn() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { userDetail, setUserDetail } = useContext(UserDetailContext);
    const [loading, setLoading] = useState(false);
    const onSignClick = () => {
        setLoading(true)
        signInWithEmailAndPassword(auth, email, password)
            .then(async (resp) => {
                const user = resp.user;
                console.log(user);

                await getUserDetail();
                setLoading(false);
                router.replace('/')
                // You can navigate to the main app screen here if needed
            })
            .catch(e => {
                console.log(e);
                setLoading(false);
                ToastAndroid.show("Đăng nhập thất bại, vui lòng kiểm tra lại!", ToastAndroid.BOTTOM);
            });
        // Handle sign-in logic here

    }
    const getUserDetail = async (userEmail) => {
        const result = await getDoc(doc(db, 'users', userEmail || email));
        console.log(result.data())
        setUserDetail(result.data())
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
                fontSize: 28,
                fontWeight: 'bold',
                textAlign: 'center'

            }}>Chào mừng bạn trở lại!</Text>
            <TextInput placeholder='Email'
                onChangeText={(value) => setEmail(value)}
                style={styles.textInput} />
            <TextInput placeholder='Password'
                onChangeText={(value) => setPassword(value)}
                secureTextEntry={true}
                style={styles.textInput} />
            <TouchableOpacity
                onPress={onSignClick}
                disabled={loading}
                style={{
                    padding: 15,
                    backgroundColor: Colors.PRIMARY,
                    width: '100%',
                    marginTop: 25,
                    borderRadius: 8,
                }}>
                {!loading ? <Text style={{
                    fontSize: 18,
                    color: Colors.WHITE,
                    textAlign: 'center',
                }}>Đăng nhập</Text> :
                    <ActivityIndicator size={'large'} color={Colors.WHITE} />
                }

            </TouchableOpacity>

            <View style={{
                display: 'flex',
                flexDirection: 'row',
                marginTop: 20,
                gap: 5,
            }}>
                <Text style={{
                    fontWeight: 'bold',
                }}>Ban chưa có tài khoản?</Text>
                <Pressable
                    onPress={() => router.push('/auth/signUp')}
                >
                    <Text style={{
                        color: Colors.PRIMARY,
                        fontWeight: 'bold',
                    }}>Tạo tài khoản mới!</Text>
                </Pressable>
            </View>
        </View>
    )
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