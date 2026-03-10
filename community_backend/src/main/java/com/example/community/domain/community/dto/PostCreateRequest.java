package com.example.community.domain.community.dto;

public record PostCreateRequest(
        String title,
        String content,
        String writer
){
}
