package com.gprec.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.gprec.demo.model.User;
import com.gprec.demo.service.UserService;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@RestController
@CrossOrigin(origins = "*")
public class UserController {
    @Autowired
    private UserService service;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRegisterRequest body) {
        try {
            User user = service.createUser(body.getUsername(), body.getPassword());
            return ResponseEntity.ok(new UserResponse(user.getId(), user.getUsername()));
        } catch (RuntimeException e) {
            if ("USERNAME_EXISTS".equals(e.getMessage())) {
                return ResponseEntity.badRequest().body("This username is already registered. Try another.");
            }
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserLoginRequest body) {
        try {
            User user = service.validateUser(body.getUsername(), body.getPassword());
            return ResponseEntity.ok(new UserResponse(user.getId(), user.getUsername()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }
    @DeleteMapping("/users/{id}")
public ResponseEntity<?> deleteUser(@PathVariable Long id) {
    try {
        service.deleteUser(id);
        return ResponseEntity.ok("User deleted successfully.");
    } catch (RuntimeException e) {
        return ResponseEntity.badRequest().body(e.getMessage());
    }
}

}

@Data
@AllArgsConstructor
@NoArgsConstructor
class UserRegisterRequest {
    private String username;
    private String password;
}

@Data
@AllArgsConstructor
@NoArgsConstructor
class UserLoginRequest {
    private String username;
    private String password;
}

@Data
@AllArgsConstructor
@NoArgsConstructor
class UserResponse {
    private Long id;
    private String username;
}
