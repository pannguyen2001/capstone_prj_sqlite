import AccountRepository from "@/repositories/account.repository"
import { Account, CreateAccountDto } from "@/types/account.type"
import { loggerWrapper } from "@/utils"
import validateCreateAccount from "@/validators/account.validator"


export default class AccountService {
  constructor(
    private repo: AccountRepository
  ) { }

  async create(data: CreateAccountDto): Promise<void> {
    validateCreateAccount(data)
    return this.repo.create(data)
  }

  async findAll(): Promise<Account[]> {
    return this.repo.findAll()
  };

  async findById(id: string): Promise<Account | undefined> {
    return this.repo.findById(id)
  };

  async update(id: string, data: CreateAccountDto): Promise<void> {
    return this.repo.update(id, data)
  }

  async delete(id: string): Promise<void> {
    return this.repo.delete(id)
  }

}

