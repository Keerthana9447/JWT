package com.gprec.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.gprec.demo.model.ChatMessage;
import com.gprec.demo.service.ChatService;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/chat")
public class ChatController {
    @Autowired
    private ChatService service;

    @PostMapping("/send")
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody ChatMessage body) {
        ChatMessage saved = service.saveMessage(body.getSender(), body.getContent());
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/messages")
    public List<ChatMessage> getMessages() {
        return service.getAllMessages();
    }
}

