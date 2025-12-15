import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class OrdersGateway {
  @WebSocketServer()
  server!: Server;

  emitToOutlet(outletId: string, event: string, payload: any) {
    this.server.to(`outlet:${outletId}`).emit(event, payload);
  }
}
