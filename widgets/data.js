// 수업 위젯 목록. 직접 만든 위젯(file)과 바깥 링크(url)를 함께 둡니다.
const WIDGETS = [
 {id:'timer',name:'수업 타이머',emoji:'⏱',file:'timer.html',desc:'프로젝터용 큰 숫자, 1·3·5·10분 버튼, 끝나면 알람',tags:['교실','시간']},
 {id:'picker',name:'발표자 뽑기',emoji:'🎲',file:'picker.html',desc:'이름 붙여넣고 두근두근 랜덤 뽑기, 뽑힌 사람 제외',tags:['교실','랜덤']},
 {id:'groups',name:'모둠 나누기',emoji:'👥',file:'groups.html',desc:'모둠 수나 인원 수로 무작위 편성, 결과 복사',tags:['교실','랜덤']},
 {id:'score',name:'모둠 점수판',emoji:'🏆',file:'score.html',desc:'모둠별 점수 올리고 내리기, 1등 표시',tags:['교실','게임']},
 {id:'gcode',name:'G코드 시뮬레이터',emoji:'🛠',file:'gcode.html',desc:'G코드를 넣으면 공구 움직임과 깎이는 모습을 보여줌 · 선반 G71~G76, 머시닝센터 G81~G85',tags:['기계','CNC','시뮬레이션']},
 {id:'cutting',name:'절삭 조건 계산기',emoji:'⚙️',file:'cutting.html',desc:'선반·밀링 회전수(rpm)와 이송 속도 계산',tags:['기계','계산']},
 {id:'meca',name:'기계·금속 교수학습자료',emoji:'🔩',url:'https://psy88620.github.io/Meca_Metal_edu/',desc:'정역학부터 가공·용접까지 62개 실험 페이지 (깃허브)',tags:['기계','시각화','바깥 링크']},
 {id:'heat',name:'열처리 워크숍',emoji:'🔥',url:'https://github.com/psy88620/heat-treatment-workshop',desc:'열처리 워크숍 저장소 (깃허브)',tags:['기계','바깥 링크']},
];
