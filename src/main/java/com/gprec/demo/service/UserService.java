package com.gprec.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.gprec.demo.model.User;
import com.gprec.demo.repository.UserRepository;

@Service
public class UserService {
    @Autowired
    private UserRepository repository;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public User createUser(String username, String password) {
        if (repository.existsByUsername(username)) {
            throw new RuntimeException("USERNAME_EXISTS");
        }
        User user = new User(username, encoder.encode(password));
        return repository.save(user);
    }

    public User validateUser(String username, String password) {
        User user = repository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));
        if (!encoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid username or password");
        }
        return user;
    }
    public void deleteUser(Long id) {
    if (!repository.existsById(id)) {
        throw new RuntimeException("User not found");
    }
    repository.deleteById(id);
}

    public List<User> getAllUsers() {
        return repository.findAll();
    }
}
