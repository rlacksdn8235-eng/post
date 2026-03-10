package com.example.community.domain.community.dto;

import com.example.community.domain.community.entity.Post;

import java.time.LocalDateTime;

public record PostDetailResponse (
        Long postId,
        String title,
        String content,
        String writer,
        LocalDateTime createdAt
) {
    public static PostDetailResponse from(Post post) {
        return new PostDetailResponse(
                post.getPostId(),
                post.getTitle(),
                post.getContent(),
                post.getWriter(),
                post.getCreatedAt()
        );
    }
}
