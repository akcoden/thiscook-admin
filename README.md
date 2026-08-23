# thiscook-admin

thiscook 앱과 **같은 Firebase 프로젝트**를 공유하는 별도의 관리자 웹사이트입니다.
Firestore/Storage 데이터가 그대로 연결되어 있어서, 여기서 등록한 배너/제품이 바로 앱에 반영됩니다.

## 연결 원리
- thiscook 앱과 thiscook-admin은 서로 다른 코드/배포지만, `.env.local`에 넣는 Firebase 설정값(6개)이 **동일**합니다.
- 즉 같은 Firestore DB, 같은 Storage 버킷을 같이 씁니다. 관리자가 여기서 글을 쓰면 앱이 읽어가는 구조예요.
- 두 프로젝트를 각각 Vercel에 올리면 도메인(URL)은 다르고 데이터베이스는 하나로 공유됩니다.

## 1. 로컬 실행
```
npm install
cp .env.local.example .env.local   # thiscook 앱과 동일한 값 입력
npm run dev
```

## 2. 최초 관리자 등록 (1회만, 콘솔에서 직접)
1. thiscook 앱 또는 여기서 아무 이메일로 회원가입 시도 (Authentication에 계정 생성됨)
2. Firebase 콘솔 > Authentication에서 방금 만든 계정의 uid 복사
3. Firestore Database > `admins` 컬렉션 생성 > 문서 ID = 복사한 uid, 필드는 아무거나 (예: `role: "admin"`)
4. 이후부터는 여기 관리자 페이지 "계정" 탭에서 uid만 입력하면 다른 관리자도 추가 가능

## 3. 배포 (Vercel)
- thiscook 앱과 별개의 Vercel 프로젝트로 새로 만들기
- 이 폴더를 별도 GitHub 레포로 push 후 Vercel에 연결
- 환경변수는 thiscook 앱과 동일한 Firebase 값 입력
- Deploy 하면 별도 주소(예: thiscook-admin.vercel.app)로 관리자 페이지 운영 가능

## 4. 기능
- **제품**: 사진, 이름, 회사, 가격, 구매링크, 맵 색상/거리 등록 → 앱 맵/홈에 바로 반영
  - "샘플 제품 1개 바로 추가" 버튼으로 테스트용 예시 데이터 즉시 생성 가능
- **배너**: jpg 업로드, 타입(내부/제품/광고)에 따라 파일명 자동 생성
- **계정**: 전체 회원 목록 확인, uid로 다른 관리자 지정

## 5. 나중에 추가할 것
- 트래킹(설치 수, 회사별 조회수) — 이번 버전에서는 제외했습니다. 필요할 때 말씀해주세요.
# thiscook-admin
