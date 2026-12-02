import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native'
import React, { useEffect, useState } from 'react'
import GeneralButton from '../../components/GeneralButton'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import {
  clearAuthError,
  selectAuthError,
  selectAuthLoading,
  signUpUser,
} from '../../../store/authSlice'

const SignupScreen = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const loading = useAppSelector(selectAuthLoading)
  const error = useAppSelector(selectAuthError)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  useEffect(() => {
    dispatch(clearAuthError())
  }, [dispatch])

  async function signupHandler() {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert('Missing fields', 'Please fill in all the fields.')
      return
    }
    if (password.length < 6) {
      Alert.alert('Weak password', 'Password must be at least 6 characters.')
      return
    }
    if (password !== confirmPassword) {
      Alert.alert('Mismatch', 'Passwords do not match.')
      return
    }
    const result = await dispatch(signUpUser({ name: name.trim(), email: email.trim(), password }))
    if (signUpUser.fulfilled.match(result)) {
      router.replace('/')
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.rootcontainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      {/* <SafeAreaView> */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.protext}>ShopMini</Text>

        <View>
          <Image style={styles.image} source={require('../../../assets/images/login.jpg')} />
        </View>

        <View>
          <Text style={styles.welcomeText}>Create account</Text>
          <Text style={styles.signinText}>Sign up to start shopping</Text>
        </View>

        {/* Full name */}
        <View>
          <Text style={styles.labelText}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Suvas"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
        </View>

        {/* Email */}
        <View>
          <Text style={styles.labelText}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="example@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password */}
        <View>
          <Text style={styles.labelText}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="........"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
          />
        </View>

        {/* Confirm password */}
        <View>
          <Text style={styles.labelText}>Confirm Password</Text>
          <TextInput
            style={styles.input}
            placeholder="........"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            autoCapitalize="none"
          />
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <GeneralButton
          title={loading ? 'Creating…' : 'Sign up'}
          onPress={loading ? () => {} : signupHandler}
        />

        <View style={styles.signin}>
          <Text>Already have an account?</Text>
          <Pressable onPress={() => router.back()} style={styles.signinPressable}>
            <Text style={styles.signinLinkText}>Sign in</Text>
          </Pressable>
        </View>

        <View style={styles.bottomContainer}>
          <Text style={styles.termsText}>By continuing you agree to our Terms</Text>
        </View>
      </ScrollView>
      {/* </SafeAreaView> */}
    </KeyboardAvoidingView>
  )
}

export default SignupScreen

const styles = StyleSheet.create({
  rootcontainer: {
    flex: 1,
    marginHorizontal: 20,
  },
  scrollContent: {
    flexGrow: 1,
  },
  protext: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: 'green',
  },
  image: {
    width: '100%',
    height: 160,
    marginTop: 10,
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  signinText: {
    fontSize: 18,
    fontWeight: '600',
    color: 'gray',
    marginBottom: 12,
  },
  labelText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    borderColor: 'green',
    marginBottom: 12,
  },
  signin: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signinPressable: {
    margin: 10,
  },
  signinLinkText: {
    color: '#706666',
    fontWeight: 'bold',
  },
  bottomContainer: {
    marginTop: 'auto',
    paddingVertical: 10,
  },
  termsText: {
    textAlign: 'center',
    color: 'gray',
    fontSize: 14,
  },
  errorText: {
    color: '#d33',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
})
