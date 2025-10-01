using Microsoft.AspNetCore.SignalR;

public class WebRtcHub : Hub
{
    // Peer’ler arasında mesaj iletimi
    public async Task SendSignal(object data)
    {
        // Mesajı gönderen hariç diğer tüm client’lara ilet
        await Clients.Others.SendAsync("ReceiveSignal", data);
    }
}
