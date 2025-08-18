package com.demo.controller;


import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.Expense;
import com.demo.service.ExpenseService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")

public class ExpenseController {

    private final ExpenseService expenseService;

    // Add a new expense to a trip
    @PostMapping("/{tripId}")
    public ResponseEntity<Expense> addExpense(@RequestBody Expense expense,
                                              @PathVariable Long tripId,
                                              @RequestHeader("Authorization") String token) {
        Expense savedExpense = expenseService.addExpense(expense, tripId, token.substring(7));
        return ResponseEntity.ok(savedExpense);
    }

    // Get all expenses for a trip
    @GetMapping("/{tripId}")
    public ResponseEntity<List<Expense>> getExpenses(@PathVariable Long tripId,
                                                     @RequestHeader("Authorization") String token) {
        List<Expense> expenses = expenseService.getExpensesByTrip(tripId, token.substring(7));
        return ResponseEntity.ok(expenses);
    }

    // Get budget summary for a trip
    @GetMapping("/{tripId}/summary")
    public ResponseEntity<Map<String, BigDecimal>> getExpenseSummary(@PathVariable Long tripId,
                                                                      @RequestHeader("Authorization") String token) {
        Map<String, BigDecimal> summary = expenseService.getExpenseSummary(tripId, token.substring(7));
        return ResponseEntity.ok(summary);
    }

    // Update an expense
    @PutMapping("/{expenseId}")
    public ResponseEntity<Expense> updateExpense(@PathVariable Long expenseId,
                                                 @RequestBody Expense updatedExpense,
                                                 @RequestHeader("Authorization") String token) {
        Expense updated = expenseService.updateExpense(expenseId, updatedExpense, token.substring(7));
        return ResponseEntity.ok(updated);
    }

    // Delete an expense
    @DeleteMapping("/{expenseId}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long expenseId,
                                              @RequestHeader("Authorization") String token) {
        expenseService.deleteExpense(expenseId, token.substring(7));
        return ResponseEntity.noContent().build();
    }
}
