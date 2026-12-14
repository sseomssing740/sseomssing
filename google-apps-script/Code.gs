// 썸씽 참여 신청 → 구글 시트 저장 + 운영자 목록 조회. 시트의 [확장 프로그램 > Apps Script]에 붙여 넣어 사용 (README.md 참고)
// 운영자 아이디·비밀번호는 코드가 아니라 [프로젝트 설정 > 스크립트 속성]의 ADMIN_ID, ADMIN_PASSWORD에 넣는다.
const HEADERS = ["신청일시", "이름", "연락처", "출생연도", "성별", "연애 경험", "가능 시간", "남긴 말"];

function doPost(e) {
  const p = e.parameter || {};
  return p.action === "list" ? listApplications(p) : saveApplication(p);
}

function saveApplication(p) {
  const v = (k) => String(p[k] || "").trim();
  const f = {
    name: v("name"), phone: v("phone"), birth_year: v("birth_year"), gender: v("gender"),
    experience: v("experience"), availability: v("availability"), message: v("message"),
  };
  const year = Number(f.birth_year);
  const errors = [];
  if (f.name.length < 1 || f.name.length > 50) errors.push("이름을 입력해 주세요.");
  if (!/^[0-9\- ]{9,20}$/.test(f.phone)) errors.push("연락처를 확인해 주세요.");
  if (!/^[0-9]{4}$/.test(f.birth_year) || year < 1940 || year > 2012) errors.push("출생연도를 확인해 주세요.");
  if (!["", "여성", "남성", "응답 안 함"].includes(f.gender) || !["", "있음", "없음"].includes(f.experience)) {
    errors.push("선택 항목을 다시 골라 주세요.");
  }
  if (f.availability.length < 1 || f.availability.length > 200) errors.push("인터뷰 가능한 요일·시간을 입력해 주세요.");
  if (f.message.length > 1000) errors.push("남기고 싶은 말은 1000자 이내로 적어 주세요.");
  if (v("consent") !== "yes") errors.push("개인정보 수집·이용에 동의해 주세요.");
  if (errors.length) return json({ ok: false, errors });

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  // 앞에 '를 붙여 글자로 저장: 010의 0이 사라지거나 =로 시작하는 입력이 수식으로 실행되는 것을 막음
  const text = (s) => "'" + s;
  sheet.appendRow([
    new Date(), text(f.name), text(f.phone), year, text(f.gender),
    text(f.experience), text(f.availability), text(f.message),
  ]);
  return json({ ok: true });
}

function listApplications(p) {
  const props = PropertiesService.getScriptProperties();
  // 스크립트 속성에 실수로 들어간 앞뒤 공백은 무시
  const id = (props.getProperty("ADMIN_ID") || "").trim();
  const password = (props.getProperty("ADMIN_PASSWORD") || "").trim();
  // 아이디나 비밀번호를 설정하지 않았거나 비밀번호가 8자 미만이면 아무도 못 들어오게 막는다
  if (!id || !password || password.length < 8 || String(p.id || "") !== id || String(p.password || "") !== password) {
    Utilities.sleep(1500); // 무작위 대입을 늦춘다
    return json({ ok: false, errors: ["아이디 또는 비밀번호가 올바르지 않습니다."] });
  }
  const rows = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].getDataRange().getDisplayValues();
  return json({ ok: true, headers: HEADERS, rows: rows.slice(1).filter((r) => r.some((c) => c !== "")).reverse() });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// 로그인 문제 점검용: 편집기에서 이 함수를 선택해 ▶ 실행하면 '실행 로그'에 상태만 보여줌 (값 자체는 출력하지 않음)
function checkAdminSettings() {
  const props = PropertiesService.getScriptProperties().getProperties();
  Logger.log("저장된 속성 이름: " + JSON.stringify(Object.keys(props)));
  ["ADMIN_ID", "ADMIN_PASSWORD"].forEach((key) => {
    const v = props[key];
    if (v == null) return Logger.log(key + ": 없음 ← 이름 철자를 확인하세요");
    Logger.log(key + ": " + v.length + "글자" +
      (v !== v.trim() ? ", 앞뒤에 공백 있음 ← 지우세요" : "") +
      (/["']/.test(v) ? ", 따옴표 포함 ← 지우세요" : ""));
  });
}
