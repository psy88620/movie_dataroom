// 수업 위젯 목록. 직접 만든 위젯(file)과 바깥 링크(url)를 함께 둡니다.
const WIDGETS = [
 {id:'timer',name:'수업 타이머',emoji:'⏱',file:'timer.html',desc:'프로젝터용 큰 숫자, 1·3·5·10분 버튼, 끝나면 알람',tags:['교실','시간']},
 {id:'picker',name:'발표자 뽑기',emoji:'🎲',file:'picker.html',desc:'이름 붙여넣고 두근두근 랜덤 뽑기, 뽑힌 사람 제외',tags:['교실','랜덤']},
 {id:'groups',name:'모둠 나누기',emoji:'👥',file:'groups.html',desc:'모둠 수나 인원 수로 무작위 편성, 결과 복사',tags:['교실','랜덤']},
 {id:'score',name:'모둠 점수판',emoji:'🏆',file:'score.html',desc:'모둠별 점수 올리고 내리기, 1등 표시',tags:['교실','게임']},
 {id:'cutting',name:'절삭 조건 계산기',emoji:'⚙️',file:'cutting.html',desc:'선반·밀링 회전수(rpm)와 이송 속도 계산',tags:['기계','계산']},
 {id:'meca',name:'기계·금속 교수학습자료',emoji:'🔩',url:'https://psy88620.github.io/Meca_Metal_edu/',desc:'정역학부터 가공·용접까지 62개 실험 페이지 (깃허브)',tags:['기계','시각화','바깥 링크']},
 {id:'heat',name:'열처리 워크숍',emoji:'🔥',url:'https://github.com/psy88620/heat-treatment-workshop',desc:'열처리 워크숍 저장소 (깃허브)',tags:['기계','바깥 링크']},
 {id:'viz',name:'기계 금속 시각화 모음',emoji:'🧪',url:'https://claude.ai/artifact/78Vj3onxYwkjCgqxEnbPHQ',desc:'8개 분야 54개 실험 페이지 목차 (Claude, 내 계정으로 열기)',tags:['기계','시각화','Claude']},
 {id:'ncgrader',name:'NC 코드 채점기',emoji:'📝',url:'https://claude.ai/artifact/9h4E6gJ2krTbFjFgeqm96L',desc:'학생 NC 코드 채점 도구 (Claude, 내 계정으로 열기)',tags:['기계','평가','Claude']},
 {id:'alarm',name:'CNC MCT 알람 LIST',emoji:'🚨',url:'https://claude.ai/artifact/5AcvTgKQHhg1thRdvX2vKX',desc:'CNC·머시닝센터 알람 정리 문서 (Claude, 내 계정으로 열기)',tags:['기계','문서','Claude']},
];
