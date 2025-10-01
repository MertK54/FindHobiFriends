import { HubConnectionBuilder, LogLevel } from '@microsoft/signalr';

const connection = new HubConnectionBuilder()
  .withUrl("http://5ab15de404be.ngrok-free.app/webrtcHub") // ngrok veya local API URL'in
  .configureLogging(LogLevel.Information)
  .withAutomaticReconnect()
  .build();

connection.start()
  .then(() => console.log("SignalR Connected"))
  .catch(err => console.error("SignalR connection error:", err));

export default connection;
