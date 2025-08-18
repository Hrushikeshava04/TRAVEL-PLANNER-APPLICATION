package com.demo.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.demo.model.Expense;
import com.demo.model.Trip;
import com.demo.model.User;
import com.demo.repository.ExpenseRepository;
import com.demo.repository.TripRepository;
import com.demo.repository.UserRepository;
import com.demo.security.JwtTokenUtil;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final TripRepository tripRepository;
    private final UserRepository userRepository;
    private final JwtTokenUtil jwtTokenUtil;

    // Helper method to get User entity from token
    private User getUserFromToken(String token) {
        String username = jwtTokenUtil.extractUsername(token);
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found with username: " + username));
    }

    // Add new expense
    public Expense addExpense(Expense expense, Long tripId, String token) {
        User user = getUserFromToken(token);
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found with id: " + tripId));

        expense.setTrip(trip);
        expense.setUser(user);
        return expenseRepository.save(expense);
    }

    // Get all expenses for a trip
    public List<Expense> getExpensesByTrip(Long tripId, String token) {
        User user = getUserFromToken(token);
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found with id: " + tripId));

        return expenseRepository.findByTripAndUser(trip, user);
    }

    // Get summary: total estimated, actual, remaining
    public Map<String, BigDecimal> getExpenseSummary(Long tripId, String token) {
        List<Expense> expenses = getExpensesByTrip(tripId, token);

        BigDecimal totalEstimated = expenses.stream()
                .map(e -> e.getEstimatedAmount() != null ? e.getEstimatedAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalActual = expenses.stream()
                .map(e -> e.getActualAmount() != null ? e.getActualAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal remaining = totalEstimated.subtract(totalActual);

        return Map.of(
                "estimated", totalEstimated,
                "actual", totalActual,
                "remaining", remaining
        );
    }

    // Update an expense
    public Expense updateExpense(Long id, Expense updatedExpense, String token) {
        User user = getUserFromToken(token);
        Expense existing = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found with id: " + id));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized access");
        }

        existing.setCategory(updatedExpense.getCategory());
        existing.setDescription(updatedExpense.getDescription());
        existing.setDate(updatedExpense.getDate());
        existing.setEstimatedAmount(updatedExpense.getEstimatedAmount());
        existing.setActualAmount(updatedExpense.getActualAmount());

        return expenseRepository.save(existing);
    }

    // Delete an expense
    public void deleteExpense(Long id, String token) {
        User user = getUserFromToken(token);
        Expense existing = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found with id: " + id));

        if (!existing.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized access");
        }

        expenseRepository.delete(existing);
    }
}
