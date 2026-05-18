
import express from "express"
import { db } from "@/configs/database"
import AccountRepository from "@/repositories/account.repository"
import AccountService from "@/services/account.service"
import AccountController from "@/controllers/account.controller"

const router = express.Router()

const accountRepository = new AccountRepository(db)
const accountService = new AccountService(accountRepository)
const accounController = new AccountController(accountService)

router.post('/', accounController.create)

router.get('/', accounController.findAll)

export default router;