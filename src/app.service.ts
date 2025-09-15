import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Este es mi api crud con nest js!!!!!';
  }
}
//traer un user 