import { Account } from 'src/auth/entities/account.entity';

export type CreateAccountDto = Omit<Account, 'id'>;
