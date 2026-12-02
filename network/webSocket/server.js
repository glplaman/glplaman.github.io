const { WebSocketServer } = require('ws');

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('有客户端连接进来了');

  // 连接建立后，主动推一条欢迎消息
  ws.send(JSON.stringify({ type: 'welcome', text: '欢迎连接 WebSocket 服务器' }));

  // 收到客户端消息
  ws.on('message', (data) => {
    const text = data.toString();
    console.log('收到客户端消息:', text);

    // 回一条给这个客户端
    ws.send(JSON.stringify({ type: 'echo', text: `服务端已收到: ${text}` }));

    // 广播给所有客户端（包括自己）
    wss.clients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify({ type: 'broadcast', text: `广播: ${text}` }));
      }
    });
  });

  // 客户端断开
  ws.on('close', () => {
    console.log('客户端已断开');
  });
});

console.log('WebSocket 服务端已启动: ws://localhost:8080');