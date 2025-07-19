import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersRepository {
  constructor() {}

  findUnique(args) {
    throw new Error('Method not implemented.');
  }

  findMany(args?) {
    throw new Error('Method not implemented.');
  }

  create(data) {
    throw new Error('Method not implemented.');
  }
}

