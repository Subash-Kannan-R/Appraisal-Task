package com.example.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.backend.model.Member;
import com.example.backend.repository.MemberRepository;

@Service
public class MemberService {

    private final MemberRepository memberRepository;

    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }

    public Member saveMember(Member member) {
        String normalizedName = member.getName() == null ? "" : member.getName().trim();
        if (normalizedName.isEmpty()) {
            throw new IllegalArgumentException("Member Name is required");
        }
        if (memberRepository.existsByNameIgnoreCase(normalizedName)) {
            throw new IllegalArgumentException("Member already stored");
        }
        member.setName(normalizedName);
        return memberRepository.save(member);
    }

    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }

    public Optional<Member> getMemberById(Long id) {
        return memberRepository.findById(id);
    }
}
