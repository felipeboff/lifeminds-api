import { Account } from 'src/users/entities/account.entity';

export type CreateAccountDto = Omit<Account, 'id'>;
