package com.demo.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.demo.model.Expense;
import com.demo.model.Trip;
import com.demo.model.User;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findByTripAndUser(Trip trip, User user);
}
