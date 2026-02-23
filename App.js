import { NewAppScreen } from '@react-native/new-app-screen';
import { View, Button, Alert, TextInput } from 'react-native';
import React, { use, useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import {auth} from '../REGISTER/src/config/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth/web-extension';
// const App = () => {
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//         backgroundColor: 'black',
//       }}
//     >
//       <Text style={{ color: 'white' }}>James harden Jameson Sanit</Text>
//     </View>
//   );
// };

const SignUpscreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = async () => {
    try { await signInWithEmailAndPassword (auth ,email,password);
      Alert.alert('Success', 'Logged In!')
    } catch (error) {'Error', error.message}
  };

  return (
    <View style={{flex:1, justifyContent:'center', alignContent:'center', padding:40}}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput
        placeholder="password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        
      />
      <Button title="Log Up" onPress={handleSignUp }/>
    </View>
  );
};
export default SignUpscreen;
