[README.md](https://github.com/user-attachments/files/36312125/README.md)
# SOMETHING 회사 사이트

GitHub Pages로 공개하는 정적 사이트입니다. 참여 신청 내용은 구글 시트에 저장되고, 운영자는 사이트의 운영자 페이지에서 비밀번호로 로그인해 확인합니다.

| 파일 | 역할 |
|---|---|
| `index.html` | 회사 소개 메인 페이지 |
| `apply.html` | 참여 신청 폼 |
| `admin.html` | 운영자 로그인 후 신청 목록 보기 |
| `style.css` | 공통 디자인 |
| `google-apps-script/Code.gs` | 신청 저장과 운영자 목록 조회를 처리하는 코드 (구글 쪽에 붙여 넣음) |

## 1. 구글 시트 준비 (처음 한 번)

1. 운영자 구글 계정으로 [sheets.new](https://sheets.new)에서 새 시트를 만들고 이름을 `썸씽 참여 신청`으로 바꿉니다.
2. 메뉴 **확장 프로그램 → Apps Script**를 엽니다.
3. 기본 코드를 지우고 `google-apps-script/Code.gs` 내용을 붙여 넣은 뒤 저장합니다.
4. 오른쪽 위 **배포 → 새 배포** → 유형 **웹 앱**을 고릅니다.
   - 실행 계정: **나**
   - 액세스 권한이 있는 사용자: **모든 사용자** (사이트 방문자가 신청을 보낼 수 있어야 하므로)
5. 권한 승인 후 나오는 **웹 앱 URL**(`https://script.google.com/macros/s/.../exec`)을 복사합니다.
6. `apply.html`과 `admin.html`의 `SCRIPT_URL`을 그 주소로 바꿉니다.
7. Apps Script 왼쪽 **프로젝트 설정(톱니바퀴) → 스크립트 속성 → 스크립트 속성 추가**에서
   속성 `ADMIN_ID`에 운영자 아이디, `ADMIN_PASSWORD`에 운영자 비밀번호(8자 이상)를 각각 넣고 저장합니다.

> 신청 목록은 아이디와 비밀번호가 모두 맞을 때만 내려줍니다. 둘 중 하나라도 설정하지 않으면 아무도 볼 수 없습니다.
> 아이디·비밀번호는 코드나 GitHub에 적지 마세요. 바꾸려면 스크립트 속성 값만 고치면 됩니다 (재배포 불필요).
> 시트 자체는 **공유하지 마세요**.
> `Code.gs`를 고친 뒤에는 **배포 → 배포 관리 → 수정 → 새 버전**으로 다시 배포해야 반영됩니다.

## 2. GitHub Pages로 공개

1. GitHub에서 새 저장소를 만듭니다 (예: `something-site`, Public).
2. **Add file → Upload files**로 이 폴더의 파일을 모두 올립니다. `google-apps-script` 폴더도 함께 올려도 됩니다 (비밀 정보 없음).
3. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch`, 브랜치 `main` / `/(root)`로 저장합니다.
4. 1~2분 뒤 `https://<아이디>.github.io/something-site/` 주소로 열립니다.

## 신청 데이터 관리

- 신청 목록: 사이트 맨 아래 **운영자 로그인** → 아이디·비밀번호 입력 (새로고침하면 로그아웃)
- 보유 기간이 지난 신청은 시트에서 행을 삭제하세요.
