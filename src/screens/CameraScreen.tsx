import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack'; // Import this for navigation
import { ChatStackParamList } from '../navigation/types';

// Define the specific params for the Camera screen
type CameraScreenRouteParams = {
  onPictureTaken: (uri: string) => void;
};

// Define the navigation prop type
type CameraScreenNavigationProp = NativeStackNavigationProp<ChatStackParamList, 'Camera'>;

// Define the route prop type, explicitly including the params
type CameraScreenRouteProp = RouteProp<ChatStackParamList, 'Camera'>;

// Combine them into a single Props interface as suggested
interface Props {
  navigation: CameraScreenNavigationProp;
  route: CameraScreenRouteProp & { params: CameraScreenRouteParams }; // Explicitly add params
}

export default function CameraScreen({ navigation, route }: Props) { 
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  
  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  if (!permission) return <View />; 

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: 'center' }}>We need your permission to show the camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.permissionBtn}>
          <Text style={{ color: 'white' }}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      if (route.params?.onPictureTaken) {
        route.params.onPictureTaken(photo.uri);
      }
      navigation.goBack(); 
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <SafeAreaView style={styles.controls}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={32} color="white" />
          </TouchableOpacity>
          
          <View style={styles.bottomControls}>
            <TouchableOpacity onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}>
              <Ionicons name="camera-reverse" size={32} color="white" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.snapButton} onPress={takePicture} />
            
            <View style={{ width: 32 }} /> 
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  camera: { flex: 1 },
  controls: { flex: 1, justifyContent: 'space-between', padding: 20 },
  bottomControls: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginBottom: 40 },
  snapButton: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'white', borderWidth: 5, borderColor: '#ccc' },
  permissionBtn: { marginTop: 20, padding: 15, backgroundColor: '#00a884', borderRadius: 10 }
});
