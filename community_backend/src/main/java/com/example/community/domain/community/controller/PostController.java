package com.example.community.domain.community.controller;

import com.example.community.domain.community.dto.PostCreateRequest;
import com.example.community.domain.community.dto.PostDetailResponse;
import com.example.community.domain.community.dto.PostResponse;
import com.example.community.domain.community.dto.PostUpdateRequest;
import com.example.community.domain.community.service.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/post")
public class PostController {
    private final PostService postService;

    // Create
    @PostMapping
    public ResponseEntity<Void> createPost(
            @RequestBody PostCreateRequest request
            ) {
        postService.createPost(request);
        return ResponseEntity.ok().build();
    }

    // Read
    @GetMapping
    public ResponseEntity<Page<PostResponse>> findAllPost(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(postService.findAllPost(page, size));
    }

    @GetMapping("/{postId}")
    public ResponseEntity<PostDetailResponse> getPostDetail(
            @PathVariable Long postId
    ) {
        return ResponseEntity.ok(postService.getPostDetail(postId));
    }

    // Update
    @PutMapping("/{postId}")
    public ResponseEntity<Void> updatePost(
            @PathVariable Long postId,
            @RequestBody PostUpdateRequest request
            ) {
        postService.updatePost(postId, request);
        return ResponseEntity.ok().build();
    }

    // Delete
    @DeleteMapping("/{postId}")
    public ResponseEntity<Void> deletePost(
            @PathVariable Long postId
    ) {
        postService.deletePost(postId);
        return ResponseEntity.noContent().build();
    }
}
