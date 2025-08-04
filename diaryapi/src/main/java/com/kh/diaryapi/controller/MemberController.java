package com.kh.diaryapi.controller;

import com.kh.diaryapi.dto.MemberDTO;
import com.kh.diaryapi.dto.MemberModifyDTO; // MemberModifyDTO 임포트 추가
import com.kh.diaryapi.dto.PasswordChangeDTO;
import com.kh.diaryapi.service.MemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/member")
public class MemberController {

    private final MemberService memberService;

    @PutMapping("/password")
    public ResponseEntity<String> changePassword(@AuthenticationPrincipal UserDetails userDetails, @RequestBody PasswordChangeDTO passwordChangeDTO) {
        memberService.changePassword(userDetails.getUsername(), passwordChangeDTO.getCurrentPassword(), passwordChangeDTO.getNewPassword());
        return ResponseEntity.ok("Password changed successfully");
    }

    @PostMapping("/join")
    public ResponseEntity<String> join(@RequestBody MemberDTO memberDTO) {
        memberService.register(memberDTO);
        return ResponseEntity.ok("User registered successfully");
    }

    // 회원 정보 수정 엔드포인트 추가
    @PutMapping("/modify")
    public ResponseEntity<String> modify(@RequestBody MemberModifyDTO memberModifyDTO) {
        memberService.modifyMember(memberModifyDTO);
        return ResponseEntity.ok("Member information modified successfully");
    }
}
