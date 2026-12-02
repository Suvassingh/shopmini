import {
  KeyboardAvoidingView,
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
  Platform,
} from 'react-native'
import React from 'react'
import GeneralButton from '../../components/GeneralButton'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useState, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import {
  loginUser,
  selectAuthError,
  selectAuthLoading,
  clearAuthError,
} from '../../../store/authSlice'
import { useSelector } from 'react-redux'
const SigninScreen = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const loading = useSelector(selectAuthLoading)
  const error = useAppSelector(selectAuthError)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    dispatch(clearAuthError())
  }, [dispatch])

  async function signinHandler() {
    if (!email.trim() || !password) {
      Alert.alert('Missing fields', 'Enter your email and password.')
      return
    }
    const result = await dispatch(loginUser({ email: email.trim(), password }))
    if (loginUser.fulfilled.match(result)) {
      router.replace('/')
    }
  }
  function forgetPasswordHandler() {
    console.log('forgetPasswordHandler clicked')
  }
  return (
    <KeyboardAvoidingView
      style={styles.rootcontainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <SafeAreaView>
        <Text style={styles.protext}>ShopMini</Text>
        <View>
          <Image style={styles.image} source={require('../../../assets/images/business.png')} />
        </View>
        <View>
          <Text style={styles.welcomeText}>Welcome back</Text>
          <Text style={styles.signinText}>Sign in to keep shopping</Text>
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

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
            inlineImageLeft="search_icon"
          />
        </View>
        <GeneralButton
          title={loading ? 'Signing in…' : 'Sign in'}
          onPress={loading ? () => {} : signinHandler}
        />
        <Pressable onPress={forgetPasswordHandler} style={styles.forgotPressable}>
          <Text style={styles.forgetText}>Forgot Password ?</Text>
        </Pressable>
        <View style={styles.signup}>
          <Text>Don't have an account?</Text>
          <Pressable
            onPress={() => {
              router.push({ pathname: '/signup' })
            }}
            style={styles.forgotPressable}
          >
            <Text style={styles.signupText}>SignUp</Text>
          </Pressable>
        </View>
        <View style={styles.bottomContainer}>
          <Text style={styles.termsText}>By continuing you agree to our Terms</Text>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  )
}

export default SigninScreen

const styles = StyleSheet.create({
  rootcontainer: {
    flex: 1,
    marginHorizontal: 20,
  },
  protext: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: 'green',
  },

  image: {
    width: '100%',
    height: 300,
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
  bottomContainer: {
    marginTop: 'auto',
    paddingVertical: 10,
  },
  termsText: {
    textAlign: 'center',
    color: 'gray',
    fontSize: 14,
  },
  forgotPressable: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    margin: 10,
  },
  forgetText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f55252',
  },
  signup: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupText: {
    color: '#706666',
  },
  errorText: {
    color: '#d33',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
})
