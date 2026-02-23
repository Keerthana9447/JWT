package com.gprec.demo.service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gprec.demo.model.ChatMessage;
import com.gprec.demo.repository.ChatRepository;

@Service
public class ChatService {
    @Autowired
    private ChatRepository repository;

    public ChatMessage saveMessage(String sender, String content) {
        ChatMessage msg = new ChatMessage();
        msg.setSender(sender);
        msg.setContent(content);
        msg.setTimestamp(LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss")));
        return repository.save(msg);
    }

    public List<ChatMessage> getAllMessages() {
        return repository.findAll();
    }
}
