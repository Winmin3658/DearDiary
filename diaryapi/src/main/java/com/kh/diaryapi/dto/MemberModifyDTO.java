package com.kh.diaryapi.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MemberModifyDTO {
    private String email;
    private String pw;
    private String nickname;
    private boolean social;
}
