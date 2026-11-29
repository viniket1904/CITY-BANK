
package com.app.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.model.Account;

public interface BankRepository extends JpaRepository<Account, Integer> {

    Account findByUsernameAndPassword(String username, String password);

    Account findByAccno(Long accno);

   
    boolean existsByUsername(String username);//checks whether a username already exists

    
    Account findTopByOrderByAccnoDesc();//gets the account having the highest account number, 
    									//so we can generate the next one

}
