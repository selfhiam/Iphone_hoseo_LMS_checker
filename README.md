# 호서 LMS 체크 (아이폰 Safari)

호서대 LMS(learn.hoseo.ac.kr) 화면 오른쪽 아래에 파란 버튼을 띄우고, 누르면 **이번 주 할 일 · 과목 · 동영상 출석 · 공지**를 한 화면에 보여 주는 스크립트입니다.
학교에서 만든 것이 아닌 개인용 비공식 도구입니다.

## 설치 방법 고르기

| 방법 | 장점 | 단점 |
|---|---|---|
| **A. Safari 북마크 (북마클릿)** | 앱 설치 없음, 업데이트 자동 | LMS 화면에서 매번 북마크를 눌러야 함 |
| **B. Userscripts 앱** | LMS를 열면 버튼이 자동으로 뜸 | 앱 설치와 Safari 확장 설정이 필요 |

## A. Safari 북마크로 쓰기 (앱 설치 없음)

> 버튼 하나로 코드를 복사할 수 있는 안내 페이지: **https://selfhiam.github.io/Iphone_hoseo_LMS_checker/bookmarklet.html**
> 아이폰 Safari로 열고 그대로 따라 하면 됩니다. 아래는 같은 내용입니다.

### 1단계. 코드 복사하기

아래 한 줄 전체를 복사합니다. GitHub에서 보고 있다면 코드 칸 오른쪽 위 **복사 버튼**(겹친 네모)을 누르세요.
코드는 `javascript:` 로 시작해서 `})();` 로 끝나야 합니다. (같은 내용이 [`bookmarklet.txt`](bookmarklet.txt)에도 있습니다.)

```
javascript:(function(){var LMS='https://learn.hoseo.ac.kr';var PAGES='https://selfhiam.github.io/Iphone_hoseo_LMS_checker/hoseo-lms-check.user.js';var RAW='https://raw.githubusercontent.com/selfhiam/Iphone_hoseo_LMS_checker/main/hoseo-lms-check.user.js';var MSG_FAIL='\uC2A4\uD06C\uB9BD\uD2B8\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC778\uD130\uB137 \uC5F0\uACB0\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.';if(location.origin!==LMS){location.href=LMS+'/my/';return;}var running=document.getElementById('hoseo-lms-check');if(running){running.dispatchEvent(new CustomEvent('hlc-open'));return;}function add(script){script.setAttribute('data-hlc-inject','1');document.documentElement.appendChild(script);}var s=document.createElement('script');s.src=PAGES+'?t='+Date.now();s.onerror=function(){fetch(RAW+'?t='+Date.now(),{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();}).then(function(code){var inline=document.createElement('script');inline.textContent=code;add(inline);}).catch(function(){alert(MSG_FAIL);});};add(s);})();
```

### 2단계. 아무 페이지나 북마크 추가

1. Safari에서 아무 페이지(지금 이 페이지도 됨)를 연 상태로 **공유 버튼**(네모에 위쪽 화살표)을 누릅니다.
   공유 버튼이 안 보이면 주소창 옆 **⋯** 을 먼저 누르세요.
2. 목록을 내려 **북마크 추가**를 누릅니다.
3. 이름을 **LMS체크** 로 바꿉니다. (나중에 주소창에서 이 이름으로 찾습니다.)
4. 위치는 **즐겨찾기** 그대로 두고 **저장**을 누릅니다.

지금 저장된 주소는 보고 있던 페이지 주소입니다. 다음 단계에서 코드로 바꿉니다.
(iOS Safari는 처음부터 `javascript:` 주소로 북마크를 만들 수 없어서 이렇게 두 번에 나눠 합니다.)

### 3단계. 북마크 주소를 코드로 바꾸기

1. Safari의 **책 모양 아이콘**(북마크)을 누릅니다. 안 보이면 **⋯ → 북마크** 입니다.
2. 위쪽에서 **북마크 탭**(책 모양)을 고르고 **즐겨찾기** 폴더로 들어갑니다.
3. 오른쪽 아래 **편집**을 누른 다음, 방금 만든 **LMS체크** 를 누릅니다.
4. 두 번째 칸(주소)의 **ⓧ** 를 눌러 내용을 지웁니다.
5. 빈 칸을 길게 눌러 **붙여넣기** 합니다.
6. 키보드의 **완료** → 목록의 **완료**를 눌러 저장합니다.

주소 칸이 `javascript:` 로 시작하는지 꼭 확인하세요. 앞에 `https://` 나 빈칸이 남아 있으면 동작하지 않습니다.
저장 후 주소가 `%20`, `%5C` 처럼 바뀌어 보여도 정상입니다. Safari가 실행할 때 원래대로 되돌립니다.

### 4단계. LMS에서 실행하기

1. Safari로 [learn.hoseo.ac.kr](https://learn.hoseo.ac.kr/my/) 에 들어가 **로그인**합니다.
2. LMS 화면에서 **주소창**을 누르고 **LMS체크** 를 입력합니다.
3. 아래 목록에 뜨는 **북마크 항목 LMS체크** 를 누릅니다. (Google 검색 항목이 아닙니다.)
4. 잠시 뒤 할 일 화면이 뜹니다.

주소창을 누르면 즐겨찾기가 바로 보이므로 거기서 LMS체크 를 눌러도 됩니다. 책 모양 아이콘 → 즐겨찾기 → LMS체크 도 같습니다.

> **주소창에 코드를 직접 붙여넣으면 안 됩니다.** Safari는 주소창에 입력한 `javascript:` 를 실행하지 않고 검색해 버립니다. 반드시 북마크를 눌러 실행하세요.

### 안 될 때

| 증상 | 원인과 해결 |
|---|---|
| 눌러도 아무 일이 없다 | 3단계의 주소가 `javascript:` 로 시작하고 `})();` 로 끝나는지 확인하고 다시 붙여넣으세요. 복사할 때 앞뒤가 잘린 경우가 많습니다. |
| Google 검색 결과가 뜬다 | 주소창에 코드를 직접 넣었거나 목록에서 검색 항목을 눌렀습니다. 북마크 항목을 누르세요. |
| LMS 첫 화면으로 이동만 한다 | LMS가 아닌 페이지에서 눌러서 LMS로 보낸 것입니다. 화면이 뜬 뒤 한 번 더 누르세요. |
| 로그인 화면이 뜬다 | 로그인이 풀린 상태입니다. 로그인한 뒤 다시 누르세요. |
| "스크립트를 불러오지 못했어요" | 인터넷 연결을 확인하세요. 콘텐츠 차단기 앱을 쓴다면 learn.hoseo.ac.kr 에서 잠시 꺼 보세요. |
| 어떤 북마클릿도 안 된다 | 설정 → 앱 → Safari → 고급 → **JavaScript** 가 켜져 있는지 확인하세요. |
| 카카오톡·인스타그램 안에서 열었다 | 앱 속 브라우저에서는 안 됩니다. Safari로 여세요. |
| 다른 페이지로 갔더니 화면이 사라졌다 | 정상입니다. 북마크로 띄운 화면은 그 페이지에서만 유지됩니다. 다시 누르세요. |
| Userscripts 앱도 설치돼 있다 | 같이 써도 됩니다. 이미 떠 있으면 북마크는 화면을 열기만 하고 두 번 넣지 않습니다. |

북마크는 누를 때마다 GitHub의 최신 스크립트를 불러오므로 업데이트를 따로 할 필요가 없습니다.
북마크 코드가 하는 일은 [`bookmarklet.js`](bookmarklet.js)에 주석과 함께 풀어 두었습니다.

## B. Userscripts 앱으로 설치

**아이폰 Safari로 이 주소를 여세요 → https://selfhiam.github.io/Iphone_hoseo_LMS_checker/**

버튼을 차례로 누르면 되는 설치 안내 페이지입니다 (3단계, 2분). 카카오톡에서 열었다면 Safari로 열어 주세요.

<details>
<summary>안내 페이지 없이 설치하기</summary>

1. App Store에서 **[Userscripts](https://apps.apple.com/kr/app/userscripts/id1463298887)** (무료, 개발자 Justin Wasack) 설치 → 앱을 한 번 열기
2. **설정 → 앱 → Safari → 확장 프로그램 → Userscripts** → 확장 프로그램 허용 켜기 → 모든 웹사이트 **허용**
3. 아이폰 **Safari**로 아래 주소 열기 → 주소창의 **가가**(또는 ⋯) → **Userscripts** → **Tap to install** → **Install**
   ```
   https://raw.githubusercontent.com/selfhiam/Iphone_hoseo_LMS_checker/main/hoseo-lms-check.user.js
   ```
4. Safari로 learn.hoseo.ac.kr에 로그인하면 오른쪽 아래에 파란 버튼이 생깁니다.

홈 화면 아이콘: `https://learn.hoseo.ac.kr/my/?lmscheck` 를 연 상태에서 ⋯(또는 공유) → **홈 화면에 추가** → **웹 앱으로 열기 끄기** → 추가.
이 아이콘으로 열면 오른쪽 위 ✕ 를 눌렀을 때 Safari 탭이 닫힙니다.

</details>

## 업데이트

**따로 할 일이 없습니다 (1.0.6부터).** 북마크(A 방법)는 항상 최신 버전을 불러옵니다.
LMS 화면을 열 때 가끔(6시간에 한 번) 새 버전이 있는지 확인해서 받아 두고, 다음에 LMS 화면을 열 때부터 새 버전으로 바뀝니다.

- 1.0.5 이하를 쓰고 있다면 **한 번만** 직접 업데이트해 주세요: LMS 화면에서 가가(또는 ⋯) → **Userscripts** → 위쪽 **구름 모양 버튼** → **Check Updates** → **Update** → 새로고침
- 설정 → 업데이트에서 지금 버전을 보거나 자동 업데이트를 끌 수 있습니다.

## 안전

- 이미 로그인한 LMS 화면 안에서 LMS 페이지를 읽기만 합니다. 비밀번호를 다루지 않습니다.
- 읽은 정보는 내 아이폰 Safari에만 저장되고 다른 곳으로 보내지 않습니다.
- 학교 서버 부담을 줄이려고 처음 열 때와 새로고침 버튼을 누를 때만 LMS를 읽습니다.
- 새 버전은 이 저장소에서만 받습니다.

## 파일

| 파일 | 설명 |
|---|---|
| `index.html` | 설치 안내 페이지 (GitHub Pages) |
| `hoseo-lms-check.user.js` | 스크립트 본체 (설치하는 파일) |
| `hoseo-lms-check.meta.js` | 새 버전 번호만 들어 있는 파일 (업데이트 확인용) |
| `bookmarklet.html` | Safari 북마크 설치 안내 페이지 (코드 복사 버튼) |
| `bookmarklet.txt` | 북마크 주소에 넣는 한 줄 코드 |
| `bookmarklet.js` | 북마크 코드의 읽기 쉬운 원본 (주석 포함) |
| `shortcut-loader.js` | 단축어 앱용 코드 |
