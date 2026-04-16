package com.eduportal.controller;

import com.eduportal.model.User;
import com.eduportal.model.Student;
import com.eduportal.repository.UserRepository;
import com.eduportal.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username"); // This is username or rollnumber
        String password = credentials.get("password");

        // Check if teacher
        Optional<User> userOpt = userRepository.findByUsername(username);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (user.getPassword().equals(password)) {
                Map<String, String> response = new HashMap<>();
                response.put("role", user.getRole());
                response.put("identifier", username);
                return ResponseEntity.ok(response);
            }
        }

        // Check if student
        Optional<Student> studentOpt = studentRepository.findByRollNumber(username);
        if (studentOpt.isPresent()) {
            Student student = studentOpt.get();
            if (student.getPassword().equals(password)) {
                Map<String, String> response = new HashMap<>();
                response.put("role", "STUDENT");
                response.put("identifier", username);
                response.put("name", student.getName());
                return ResponseEntity.ok(response);
            }
        }

        return ResponseEntity.status(401).body("Invalid credentials");
    }
}
