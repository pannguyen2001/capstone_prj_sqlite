import AccountService from "@/services/account.service"
import { loggerWrapper } from "@/utils"

export default class AccountController {
    constructor(
      private service: AccountService
    ) {}

    protected _create = async(req, res, next) => {
        const result = await this.service.create(req.body)
        res.json(result)
    }

    protected _findAll = async (req, res, next) => {
        const result = await this.service.findAll()
        res.json(result)
    }

    public create = loggerWrapper(this._create)
    public findAll = loggerWrapper(this._findAll)
  }

