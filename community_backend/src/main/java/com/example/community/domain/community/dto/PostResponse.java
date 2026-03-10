package com.example.community.domain.community.dto;

import com.example.community.domain.community.entity.Post;

import java.time.LocalDateTime;

public record PostResponse(
        Long postId,
        String title,
        String writer,
        LocalDateTime createdAt
) {
    public static PostResponse from(Post post) {
        return new PostResponse(
                post.getPostId(),
                post.getTitle(),
                post.getWriter(),
                post.getCreatedAt()
        );
    }
}
