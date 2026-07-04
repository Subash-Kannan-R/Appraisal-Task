package com.example.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.backend.model.Member;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {
    boolean existsByNameIgnoreCase(String name);
}
