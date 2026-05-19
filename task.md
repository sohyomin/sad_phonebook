# Task: 웹 기반 전화번호 관리 시스템 구현

## 진행 상태 표기
- [ ] 미완료
- [x] 완료

---

## Phase 1. 프로젝트 초기화

- [x] **T-01** Next.js 프로젝트 생성
  - `npx create-next-app@latest sad-phonebook --typescript --tailwind --eslint --app`
  - App Router 사용, src/ 디렉터리 없이 구성

- [x] **T-02** 필수 패키지 설치
  - `@supabase/supabase-js` — Supabase 클라이언트

- [ ] **T-03** 환경 변수 설정 ← **사용자 직접 설정 필요**
  - `.env.local` 파일 생성 (`.env.local.example` 참고)
  - `NEXT_PUBLIC_SUPABASE_URL` 설정
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY` 설정
  - `.env.local`을 `.gitignore`에 추가 확인 (완료)

---

## Phase 2. Supabase 설정

- [ ] **T-04** Supabase 프로젝트 생성 ← **사용자 직접 설정 필요**
  - Supabase 대시보드에서 새 프로젝트 생성
  - 프로젝트 URL 및 anon key 복사

- [ ] **T-05** `contacts` 테이블 생성 ← **사용자 직접 설정 필요**
  - SQL Editor에서 아래 DDL 실행
  ```sql
  create table contacts (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null,
    memo text,
    created_at timestamptz default now()
  );
  ```

- [ ] **T-06** Row Level Security(RLS) 설정 ← **사용자 직접 설정 필요**
  - RLS 활성화 후 공개 읽기/쓰기/수정/삭제 정책 적용
  ```sql
  alter table contacts enable row level security;

  create policy "public read" on contacts for select using (true);
  create policy "public insert" on contacts for insert with check (true);
  create policy "public update" on contacts for update using (true);
  create policy "public delete" on contacts for delete using (true);
  ```

---

## Phase 3. Supabase 클라이언트 구성

- [x] **T-07** `lib/supabase.ts` 생성
  - 브라우저용 Supabase 클라이언트 싱글턴 작성

- [x] **T-08** `types/contact.ts` 생성
  - `Contact` 인터페이스 정의 (id, name, phone, memo, created_at)

---

## Phase 4. UI 컴포넌트 구현

- [x] **T-09** `ContactTable` 컴포넌트
  - 연락처 목록을 테이블로 렌더링
  - 이름 기준 오름차순 정렬
  - 각 행에 수정·삭제 버튼 배치
  - 데이터 없을 때 빈 상태 메시지 표시

- [x] **T-10** `ContactForm` 컴포넌트 (모달)
  - 이름(필수), 전화번호(필수), 메모(선택) 입력 필드
  - 전화번호 유효성 검사: `/^[0-9+\-\s]+$/`
  - 추가 모드 / 수정 모드 공용으로 사용
  - 취소 · 저장 버튼

- [x] **T-11** `DeleteConfirmDialog` 컴포넌트
  - 삭제 확인 다이얼로그 (취소 · 삭제 버튼)

---

## Phase 5. 데이터 연동 (CRUD)

- [x] **T-12** 연락처 목록 조회 (`SELECT`)
  - 페이지 로드 시 `contacts` 테이블 전체 조회
  - `order('name', ascending: true)` 적용

- [x] **T-13** 연락처 추가 (`INSERT`)
  - 폼 저장 시 Supabase `insert` 호출
  - 성공 후 목록 상태 즉시 갱신

- [x] **T-14** 연락처 수정 (`UPDATE`)
  - 수정 버튼 클릭 시 해당 데이터로 폼 열기
  - 저장 시 Supabase `update` 호출 (id 기준)
  - 성공 후 목록 상태 즉시 갱신

- [x] **T-15** 연락처 삭제 (`DELETE`)
  - 삭제 확인 후 Supabase `delete` 호출 (id 기준)
  - 성공 후 목록에서 즉시 제거

---

## Phase 6. 메인 페이지 조합

- [x] **T-16** `app/page.tsx` 구현
  - 헤더: "전화번호부" 타이틀 + "추가" 버튼
  - `ContactTable`, `ContactForm`, `DeleteConfirmDialog` 통합
  - 반응형 레이아웃 (Tailwind CSS)

---

## Phase 7. 배포

- [ ] **T-17** GitHub 저장소 생성 및 코드 푸시 ← **사용자 직접 수행**

- [ ] **T-18** Vercel 프로젝트 연결 ← **사용자 직접 수행**
  - Vercel 대시보드에서 GitHub 저장소 Import
  - 환경 변수 (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) 등록

- [ ] **T-19** 배포 확인 ← **사용자 직접 수행**
  - Vercel 배포 URL에서 CRUD 전 기능 동작 검증

---

## 파일 구조 (최종)

```
sad-phonebook/
├── app/
│   ├── layout.tsx
│   └── page.tsx          # T-16
├── components/
│   ├── ContactTable.tsx   # T-09
│   ├── ContactForm.tsx    # T-10
│   └── DeleteConfirmDialog.tsx  # T-11
├── lib/
│   └── supabase.ts        # T-07
├── types/
│   └── contact.ts         # T-08
├── .env.local             # T-03
└── task.md
```
