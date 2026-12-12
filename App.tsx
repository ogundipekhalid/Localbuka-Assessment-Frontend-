import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button } from 'react-native';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { AuthScreen } from './src/screens/AuthScreen';
import { DetailScreen } from './src/screens/DetailScreen';
import { DiscoveryScreen } from './src/screens/DiscoveryScreen';
import { LandingScreen } from './src/screens/LandingScreen';

const Stack = createNativeStackNavigator();

function Screens() {
  const { session, signOut } = useAuth();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen name="Welcome" component={LandingScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Discover" component={DiscoveryScreen} options={({ navigation }) => ({
          title: 'LocalBuka',
          headerRight: () => <Button title={session ? 'Log out' : 'Log in'}
            onPress={async () => {
              if (session) {
                await signOut();
                navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
              } else {
                navigation.navigate('Account');
              }
            }} />,
        })} />
        <Stack.Screen name="Restaurant" component={DetailScreen} options={{ title: 'Restaurant' }} />
        <Stack.Screen name="Account" component={AuthScreen} options={{ title: 'Your account' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return <AuthProvider><Screens /></AuthProvider>;
}
