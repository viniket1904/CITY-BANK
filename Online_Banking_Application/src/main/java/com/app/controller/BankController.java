
package com.app.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.app.model.Account;
import com.app.model.TraHistory;
import com.app.service.BankService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class BankController {

    @Autowired
    private BankService bankService;

    @PostMapping("/createAccount")
    public Account createAccount(@RequestBody Account account) {
        return bankService.createAccount(account);
    }

    @GetMapping("/login")
    public Account login(@RequestParam String username,
                         @RequestParam String password) {
        return bankService.login(username, password);
    }

    @GetMapping("/viewProfile/{accno}")
    public Account viewProfile(@PathVariable Long accno) {
        return bankService.viewProfile(accno);
    }

    @GetMapping("/checkBalance/{accno}")
    public Double checkBalance(@PathVariable Long accno) {
        return bankService.checkBalance(accno);
    }

    @PutMapping("/deposit/{accno}/{amount}")
    public String depositMoney(@PathVariable Long accno,
                               @PathVariable Double amount) {
        return bankService.depositMoney(accno, amount);
    }

    @PutMapping("/withdraw/{accno}/{amount}")
    public String withdrawMoney(@PathVariable Long accno,
                                @PathVariable Double amount) {
        return bankService.withdrawMoney(accno, amount);
    }

    @GetMapping("/transactions/{accno}")
    public List<TraHistory> viewTransactionHistory(@PathVariable Long accno) {
        return bankService.viewTransactionHistory(accno);
    }

    @GetMapping("/adminLogin")
    public boolean adminLogin(@RequestParam String username,
                              @RequestParam String password) {
        return bankService.adminLogin(username, password);
    }

    @GetMapping("/searchCustomer/{accno}")
    public List<Account> searchCustomer(@PathVariable Long accno) {
        return bankService.searchCustomer(accno);
    }

    @GetMapping("/viewCustomer/{accno}")
    public Account viewCustomerDetails(@PathVariable Long accno) {
        return bankService.viewCustomerDetails(accno);
    }

    @GetMapping("/allCustomers")
    public List<Account> getAllCustomers() {
        return bankService.getAllCustomers();
    }

    // Customer profile update: Account Type cannot be changed
    @PutMapping("/updateCustomer")
    public Account updateCustomerDetails(@RequestBody Account account) {
        return bankService.updateCustomerDetails(account);
    }

    // Admin update: Account Type can be changed
    @PutMapping("/admin/updateCustomer")
    public Account updateCustomerDetailsByAdmin(
            @RequestBody Account account,
            @RequestParam String username,
            @RequestParam String password) {

        return bankService.updateCustomerDetailsByAdmin(
                account, username, password);
    }

    @PutMapping("/updateCustomerStatus/{accno}")
    public boolean updateCustomerStatus(
            @PathVariable Long accno,
            @RequestParam String status,
            @RequestParam String username,
            @RequestParam String password) {

        return bankService.updateCustomerStatus(
                accno, status, username, password);
    }
}
