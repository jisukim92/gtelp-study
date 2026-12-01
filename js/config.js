// G-TELP Level 2 시험 구성 (공식 안내와 다르면 이 값만 수정하세요)
// 참고 자료(블로그): Level 2 = 문법 26문항/20분, 청취 26문항/30분, 독해·어휘 28문항/40분, 총 80문항/90분
// 공식 자료로 직접 확인한 값은 아닙니다.
const CONFIG = {
  full: { grammar: 26, listening: 26, reading: 28, minutes: 90 },
  mini: { grammar: 10, listening: 10, reading: 10, minutes: 35 },
  // 모의시험 영역별 시간(분) — 청취는 음성 길이에 따르므로 0(시간 제한 없음)
  secMinutes: { grammar: 20, listening: 0, reading: 40 },
};
