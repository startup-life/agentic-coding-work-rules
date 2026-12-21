# work-rules

`work-rules`는 AI 에이전트의 작업 규칙을 담은 하네스 레포지토리입니다.

## 폴더 구조

```text
work-rules/
├── AGENTS.md
├── README.md
└── rules/
    ├── writing.md
    └── edit-scope.md
```

## 구성 요소

`AGENTS.md`는 폴더 구조를 안내합니다. 에이전트가 규칙 파일 위치를 찾는 기준이 됩니다.

`rules/writing.md`는 답변 작성 규칙을 정합니다. 답변은 400글자 내외로만 적고, 한 문단에 한 가지 내용만 두괄식으로 쓰며 내용이 바뀌면 문단을 나눕니다.

`rules/edit-scope.md`는 파일 편집 범위를 제한합니다. 요청 시 이름을 밝힌 파일만 만들거나 고치고, 다른 파일 수정이 필요하면 먼저 알립니다.
