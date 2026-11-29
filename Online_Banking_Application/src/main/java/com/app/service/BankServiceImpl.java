
package com.app.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Period;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.app.model.Account;
import com.app.model.TraHistory;
import com.app.repository.BankRepository;

@Service
public class BankServiceImpl implements BankService {

    @Autowired
    private BankRepository bankRepository;

    // Admin credentials from application.properties
    @Value("${bank.admin.username}")
    private String adminUsername;

    @Value("${bank.admin.password}")
    private String adminPassword;

    // Validate customer details
    private void validateAccount(Account account, boolean newAccount) {

        if (account.getName() == null ||
                !account.getName().matches("[a-zA-Z ]+")) {
            throw new IllegalArgumentException("Enter a valid name");
        }

        if (account.getEmail() == null ||
                !account.getEmail().matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$")) {
            throw new IllegalArgumentException("Enter a valid email");
        }

        if (account.getContact() == null ||
                String.valueOf(account.getContact()).length() != 10) {
            throw new IllegalArgumentException("Contact must contain 10 digits");
        }

        if (account.getDob() == null || account.getDob().isEmpty()) {
            throw new IllegalArgumentException("Date of birth is required");
        }

        LocalDate dob;

        try {
            dob = LocalDate.parse(account.getDob());
        } catch (Exception e) {
            throw new IllegalArgumentException("Enter DOB in yyyy-MM-dd format");
        }

        if (dob.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("DOB cannot be in the future");
        }

        int actualAge = Period.between(dob, LocalDate.now()).getYears();

        if (account.getAge() != actualAge) {
            throw new IllegalArgumentException("Age does not match date of birth");
        }

        if (account.getGender() == null || account.getGender().isEmpty()) {
            throw new IllegalArgumentException("Gender is required");
        }

        if (account.getAccountType() == null || account.getAccountType().isEmpty()) {
            throw new IllegalArgumentException("Account type is required");
        }

        if (account.getUsername() == null || account.getUsername().isEmpty()) {
            throw new IllegalArgumentException("Username is required");
        }

        if (newAccount) {
            if (account.getPassword() == null ||
                    account.getPassword().length() < 8) {
                throw new IllegalArgumentException("Password must contain at least 8 characters");
            }
        }
    }

    @Override
    public Account createAccount(Account account) {

        validateAccount(account, true);

        if (bankRepository.existsByUsername(account.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        Account lastAccount = bankRepository.findTopByOrderByAccnoDesc();

        if (lastAccount == null) {
            account.setAccno(1000000001L);
        } else {
            Long nextAccno = lastAccount.getAccno() + 1;

            if (nextAccno > 9999999999L) {
                throw new IllegalArgumentException("Account number limit reached");
            }

            account.setAccno(nextAccno);
        }

        account.setBalance(0.0);
        account.setStatus("ACTIVE");
        account.setTlist(new ArrayList<>());

        return bankRepository.save(account);
    }

    @Override
    public Account login(String username, String password) {

        Account account =
                bankRepository.findByUsernameAndPassword(username, password);

        if (account != null && "ACTIVE".equals(account.getStatus())) {
            return account;
        }

        return null;
    }

    @Override
    public Account viewProfile(Long accno) {

        Account account = bankRepository.findByAccno(accno);

        if (account != null && "ACTIVE".equals(account.getStatus())) {
            return account;
        }

        return null;
    }

    @Override
    public Double checkBalance(Long accno) {

        Account account = bankRepository.findByAccno(accno);

        if (account != null && "ACTIVE".equals(account.getStatus())) {
            return account.getBalance();
        }

        return null;
    }

    @Override
    public String depositMoney(Long accno, Double amount) {

        Account account = bankRepository.findByAccno(accno);

        if (account == null) {
            return "Account not found";
        }

        if (!"ACTIVE".equals(account.getStatus())) {
            return "Account is inactive";
        }

        if (amount == null || !Double.isFinite(amount) || amount <= 0) {
            return "Invalid amount";
        }

        account.setBalance(account.getBalance() + amount);

        TraHistory history = new TraHistory();
        history.setTraType("Deposit");
        history.setTraAmount(amount);
        history.setTraDate(LocalDateTime.now().toString());

        List<TraHistory> list = account.getTlist();

        if (list == null) {
            list = new ArrayList<>();
        }

        list.add(history);
        account.setTlist(list);

        bankRepository.save(account);

        return "Money deposited successfully";
    }

    @Override
    public String withdrawMoney(Long accno, Double amount) {

        Account account = bankRepository.findByAccno(accno);

        if (account == null) {
            return "Account not found";
        }

        if (!"ACTIVE".equals(account.getStatus())) {
            return "Account is inactive";
        }

        if (amount == null || !Double.isFinite(amount) || amount <= 0) {
            return "Invalid amount";
        }

        if (account.getBalance() < amount) {
            return "Insufficient balance";
        }

        account.setBalance(account.getBalance() - amount);

        TraHistory history = new TraHistory();
        history.setTraType("Withdraw");
        history.setTraAmount(amount);
        history.setTraDate(LocalDateTime.now().toString());

        List<TraHistory> list = account.getTlist();

        if (list == null) {
            list = new ArrayList<>();
        }

        list.add(history);
        account.setTlist(list);

        bankRepository.save(account);

        return "Money withdrawn successfully";
    }

    @Override
    public List<TraHistory> viewTransactionHistory(Long accno) {

        Account account = bankRepository.findByAccno(accno);

        if (account != null && "ACTIVE".equals(account.getStatus())) {
            return account.getTlist();
        }

        return null;
    }

    // Admin login using credentials from application.properties
    @Override
    public boolean adminLogin(String username, String password) {

        return adminUsername.equals(username)
                && adminPassword.equals(password);
    }

    @Override
    public List<Account> searchCustomer(Long accno) {

        Account account = bankRepository.findByAccno(accno);
        List<Account> list = new ArrayList<>();

        if (account != null) {
            list.add(account);
        }

        return list;
    }

    @Override
    public Account viewCustomerDetails(Long accno) {

        return bankRepository.findByAccno(accno);
    }

    // Customer update: Account Type remains unchanged
    @Override
    public Account updateCustomerDetails(Account account) {

        Account existing = bankRepository.findByAccno(account.getAccno());

        if (existing == null) {
            return null;
        }

        // Preserve the existing Account Type
        String existingAccountType = existing.getAccountType();

        // Validate the submitted details
        account.setAccountType(existingAccountType);
        validateAccount(account, false);

        if (!existing.getUsername().equals(account.getUsername()) &&
                bankRepository.existsByUsername(account.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        existing.setName(account.getName());
        existing.setEmail(account.getEmail());
        existing.setDob(account.getDob());
        existing.setContact(account.getContact());
        existing.setAge(account.getAge());
        existing.setGender(account.getGender());
        existing.setUsername(account.getUsername());

        return bankRepository.save(existing);
    }

    // Admin update: Account Type can be changed
    @Override
    public Account updateCustomerDetailsByAdmin(
            Account account,
            String username,
            String password) {

        if (!adminLogin(username, password)) {
            throw new IllegalArgumentException("Unauthorized admin access");
        }

        Account existing = bankRepository.findByAccno(account.getAccno());

        if (existing == null) {
            return null;
        }

        validateAccount(account, false);

        if (!existing.getUsername().equals(account.getUsername()) &&
                bankRepository.existsByUsername(account.getUsername())) {
            throw new IllegalArgumentException("Username already exists");
        }

        existing.setName(account.getName());
        existing.setEmail(account.getEmail());
        existing.setDob(account.getDob());
        existing.setContact(account.getContact());
        existing.setAge(account.getAge());
        existing.setGender(account.getGender());
        existing.setAccountType(account.getAccountType());
        existing.setUsername(account.getUsername());

        return bankRepository.save(existing);
    }

    @Override
    public List<Account> getAllCustomers() {

        return bankRepository.findAll();
    }

    @Override
    public boolean updateCustomerStatus(
            Long accno, String status, String username, String password) {

        if (!adminLogin(username, password)) {
            return false;
        }

        if (status == null ||
                (!status.equalsIgnoreCase("ACTIVE") &&
                        !status.equalsIgnoreCase("INACTIVE"))) {
            return false;
        }

        Account account = bankRepository.findByAccno(accno);

        if (account == null) {
            return false;
        }

        account.setStatus(status.toUpperCase());

        bankRepository.save(account);

        return true;
    }
}
