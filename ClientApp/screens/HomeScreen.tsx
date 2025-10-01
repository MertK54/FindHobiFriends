// screens/HomeScreen.tsx
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, PermissionsAndroid, Platform, Alert, Button } from 'react-native';
import {
  mediaDevices,
  RTCView,
  RTCPeerConnection,
  RTCIceCandidate,
  RTCSessionDescription,
} from 'react-native-webrtc';
import connection from '../hub/signalR'; // signalR.ts default export

const configuration = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };

const HomeScreen: React.FC = () => {
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const peerConnection = useRef<RTCPeerConnection>(new RTCPeerConnection(configuration));

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);
      if (
        granted['android.permission.CAMERA'] !== 'granted' ||
        granted['android.permission.RECORD_AUDIO'] !== 'granted'
      ) {
        Alert.alert('İzinler gerekli', 'Kamera ve mikrofon izinleri verilmedi.');
      }
    }
  };

  useEffect(() => {
    requestPermissions();

    // Local media al
    mediaDevices.getUserMedia({ video: true, audio: true })
      .then(stream => {
        setLocalStream(stream);
        stream.getTracks().forEach(track => peerConnection.current.addTrack(track, stream));
      })
      .catch(error => Alert.alert('Kamera veya mikrofon açılamadı', error.message));

    // PeerConnection eventleri
    peerConnection.current.onicecandidate = (event: any) => {
      if (event.candidate) {
        connection.invoke('SendSignal', { candidate: event.candidate });
      }
    };

    peerConnection.current.ontrack = (event: any) => {
      if (event.streams && event.streams[0]) {
        setRemoteStream(event.streams[0]);
      }
    };

    // SignalR mesajları
    connection.on('ReceiveSignal', async (data: any) => {
      if (data.sdp) {
        const desc = new RTCSessionDescription(data.sdp);
        await peerConnection.current.setRemoteDescription(desc);

        if (desc.type === 'offer') {
          const answer = await peerConnection.current.createAnswer();
          await peerConnection.current.setLocalDescription(answer);
          connection.invoke('SendSignal', { sdp: answer });
        }
      } else if (data.candidate) {
        try {
          await peerConnection.current.addIceCandidate(new RTCIceCandidate(data.candidate));
        } catch (e) {
          console.log('ICE candidate eklenemedi', e);
        }
      }
    });

    return () => {
      peerConnection.current.close();
      connection.off('ReceiveSignal');
    };
  }, []);

  // Offer oluşturup karşı tarafa gönder
  const handleStartCall = async () => {
    if (!peerConnection.current) return;
    const offer = await peerConnection.current.createOffer();
    await peerConnection.current.setLocalDescription(offer);
    connection.invoke('SendSignal', { sdp: offer });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ana Sayfaya Hoşgeldin!</Text>

      {/* Local Video */}
      {localStream && (
        <RTCView
          streamURL={localStream.toURL()}
          style={styles.video}
          objectFit="cover"
        />
      )}

      {/* Remote Video */}
      {remoteStream && (
        <RTCView
          streamURL={remoteStream.toURL()}
          style={[styles.video, { marginTop: 20 }]}
          objectFit="cover"
        />
      )}

      {/* Başlat butonu */}
      <View style={{ marginTop: 30 }}>
        <Button title="Aramayı Başlat" onPress={handleStartCall} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  text: { fontSize: 24, marginBottom: 20 },
  video: { width: 200, height: 300, backgroundColor: 'black', borderRadius: 10 },
});

export default HomeScreen;
