package com.example.community.domain.community.service;

import com.example.community.domain.community.dto.PostCreateRequest;
import com.example.community.domain.community.dto.PostDetailResponse;
import com.example.community.domain.community.dto.PostResponse;
import com.example.community.domain.community.dto.PostUpdateRequest;
import com.example.community.domain.community.entity.Post;
import com.example.community.domain.community.exception.PostNotFoundException;
import com.example.community.domain.community.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PostService {
    private final PostRepository postRepository;

    // Create
    @Transactional
    public void createPost(PostCreateRequest request) {
        postRepository.save(new Post(request.title(), request.content(), request.writer()));
    }

    // Read
    public Page<PostResponse> findAllPost(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<Post> postPage = postRepository.findAll(pageable);
        return postPage.map(PostResponse::from);
    }

    public PostDetailResponse getPostDetail(Long postId) {
        Post post = findPostById(postId);
        return PostDetailResponse.from(post);
    }

    // Update
    @Transactional
    public void updatePost(
            Long postId,
            PostUpdateRequest postUpdateRequest
    ) {
        Post post = findPostById(postId);
        post.changePost(postUpdateRequest.title(), postUpdateRequest.content());
    }

    // Delete
    @Transactional
    public void deletePost(Long postId) {
        Post post = findPostById(postId);
        postRepository.delete(post);
    }


    public Post findPostById(Long postId) {
        return postRepository.findById(postId)
                .orElseThrow(() -> new PostNotFoundException("해당 게시글을 찾을 수 없습니다. ID > " + postId));
    }
}
