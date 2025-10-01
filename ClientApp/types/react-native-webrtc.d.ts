import { RTCTrackEvent, RTCIceCandidateEvent } from 'react-native-webrtc';

declare module 'react-native-webrtc' {
  interface RTCPeerConnection {
    onicecandidate?: (event: RTCIceCandidateEvent) => void;
    ontrack?: (event: RTCTrackEvent) => void;
  };
    interface RemoteStream {
    toURL(): string;
  };

}
