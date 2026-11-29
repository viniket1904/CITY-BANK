
package com.app.service;

import java.util.List;

import com.app.model.Account;
import com.app.model.TraHistory;

public interface BankService {

    Account createAccount(Account account);

    Account login(String username, String password);

    Account viewProfile(Long accno);

    Double checkBalance(Long accno);

    String depositMoney(Long accno, Double amount);

    String withdrawMoney(Long accno, Double amount);

    List<TraHistory> viewTransactionHistory(Long accno);

    boolean adminLogin(String username, String password);

    List<Account> searchCustomer(Long accno);

    Account viewCustomerDetails(Long accno);

    // Customer update: Account Type cannot be changed
    Account updateCustomerDetails(Account account);

    // Admin update: Account Type can be changed
    Account updateCustomerDetailsByAdmin(
            Account account,
            String username,
            String password
    );

    List<Account> getAllCustomers();

    boolean updateCustomerStatus(
            Long accno,
            String status,
            String username,
            String password
    );
}
