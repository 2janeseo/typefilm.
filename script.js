const CATEGORIES={
  futuristic:  {name:'Futuristic & Cyber',         color:'#0087a2',desc:'기계적이고 하이테크하며, 차가운 전자 회로나 디스토피아적 미래'},
  'sharp-bold':{name:'Sharp & Bold Condensed',     color:'#f02800',desc:'세로로 압축되어 묵직한 압박감을 주거나, 칼날 같은 예리함으로 긴장감'},
  horror:      {name:'Horror, Slasher & Distorted',color:'#f31d1d',desc:'피가 흘러내리거나, 거칠게 난도질당하고 번진 듯한 불안정함'},
  epic:        {name:'Epic & Mythic Fantasy',      color:'#008f3c',desc:'고대 비석, 칼, 유물 등의 장식성을 띠거나 웅장하고 신비로운 문명의 서사'},
  elegant:     {name:'Elegant, Classic & Noir',    color:'#4281ae',desc:'대칭미가 뛰어난 정통 세리프나 묵직한 가죽, 느와르 무드'},
  retro:       {name:'Retro, Groovy & Kitch',      color:'#f10078',desc:'60~80년대의 아날로그 감성, 쾌활한 볼륨감, 혹은 의도적인 왜곡이 주는 유머러스함'},
  gritty:      {name:'Adventurous & Raw Gritty',   color:'#54892e',desc:'잉크가 튀거나, 페인트로 찍어내거나, 거친 텍스처의 모험적인 무드'},
  playful:     {name:'Soft, Playful & Friendly',   color:'#7d810a',desc:'곡선 위주로 다듬어져 부드럽고 말랑말랑하며, 아동·애니메이션에 어울리는'},
  minimal:     {name:'Modern, Minimal & Uncanny',  color:'#6670e4',desc:'불필요한 장식을 걷어내어 극도로 깔끔하거나, 그 완벽한 미니멀함에서 기묘하고 서늘한 느낌'},
  handwriting: {name:'Handwriting & Calligraphy',  color:'#b446ea',desc:'자유분방한 낙서, 거친 붓글씨, 유려한 로맨스풍 필기체 등 인간적인 손맛과 획의 흐름'}
};
const MOVIES=[
  // ── FUTURISTIC & CYBER
  {id:1,title:'THE MATRIX',fontName:'Miltown',fontClass:'fs-futuristic',cat:'futuristic',sz:'xl',mood:['cyber','futuristic','sharp','elegant'],moodDesc:'얇고 세련된 미래형 세리프. 디지털 코드의 흐름을 담은 차갑고 날카로운 구조.',genre:'SF / 액션',director:'Lana & Lilly Wachowski',year:1999,runtime:'136분',trivia:'아카데미 시각효과상, 편집상, 음향상, 음향편집상까지 4개 부문을 휩쓸었다. \'불릿 타임\' 촬영 기법은 이후 수많은 영화와 광고에서 모방되며 영화 촬영 문법 자체를 바꿔놓았다.',plot:'컴퓨터 프로그래머로 살아가는 토머스 앤더슨은 낮에는 평범한 회사원이지만, 밤에는 네오라는 이름의 해커로 활동한다. 그는 오랫동안 세상 어딘가에 뭔가 잘못되어 있다는 막연한 불안을 느껴왔다. 어느 날 모피어스라는 인물을 만나 충격적인 진실을 마주한다. 자신이 살아온 세계는 기계 문명이 인류를 지배하기 위해 만들어낸 정교한 가상현실 시뮬레이션이었던 것이다. 빨간 알약을 삼킨 네오는 현실 세계로 눈을 뜨고, 기계와 인류 사이의 전쟁 한복판에서 인류의 구원자로 각성하기 위한 여정을 시작한다.',line:'"There is no spoon."'},
  {id:2,title:'BATMAN FOREVER',fontName:'Batman Forever',fontClass:'fs-futuristic',cat:'futuristic',sz:'md',mood:['modern','futuristic','cyber','sharp'],moodDesc:'날카로운 각이 살아있는 미래형 하이테크 산세리프.',genre:'슈퍼히어로 / 액션',director:'Joel Schumacher',year:1995,runtime:'121분',trivia:'팀 버튼 감독의 전작들과 달리 조엘 슈마허가 메가폰을 잡으며 한층 화려하고 네온빛 가득한 비주얼로 변화했다. 짐 캐리와 토미 리 존스가 각각 리들러와 투페이스를 연기하며 강렬한 인상을 남겼다.',plot:'고담 시를 지키는 수호자 배트맨 앞에 두 명의 새로운 적이 나타난다. 천재 과학자 에드워드 니그마는 리들러가 되어 배트맨의 정체를 밝히려 하고, 전직 검사 하비 덴트는 사고로 얼굴이 반쪽이 변한 후 투페이스로 거듭난다. 브루스 웨인은 심리학자 체이스와 사랑에 빠지고, 부모를 잃고 복수에 눈먼 청년 딕 그레이슨과 조우한다. 브루스는 인간과 영웅 사이에서 자신의 정체성을 둘러싼 깊은 내면의 갈등과 마주하게 된다.',line:'"The Bat or the Man?"'},
  {id:3,title:'BLADE RUNNER',fontName:'Blade Runner',fontClass:'fs-futuristic',cat:'futuristic',sz:'lg',mood:['futuristic','sharp','cyber','noir'],moodDesc:'미래형 디스토피아를 담아낸 절제된 형태의 직선형 산세리프.',genre:'SF / 느와르',director:'Ridley Scott',year:1982,runtime:'117분',trivia:'개봉 당시에는 흥행에 실패했지만 이후 SF 장르의 미학적 기준을 새로 쓴 작품으로 재평가받았다. 감독판, 파이널 컷 등 여러 버전이 존재하며 비평가들 사이에서 끊임없이 회자된다.',plot:'2019년, 인간과 구별하기 어려운 인조인간 레플리컨트들이 우주 식민지에서 도주해 지구로 잠입한다. 은퇴한 경찰 릭 데카드는 강제로 현역에 복귀해 탈주한 넥서스-6 레플리컨트 네 명을 추적하는 임무를 맡는다. 빗속의 황폐한 미래 도시를 누비며 그는 인간성과 정체성, 그리고 존재의 의미에 대한 깊은 질문과 마주한다. 레플리컨트 레이첼과 감정적으로 연결되고, 인간과 기계의 경계가 흐려지는 혼란 속에서 자신의 정체에 대한 의심마저 품게 된다.',line:'"All those moments will be lost in time, like tears in rain."'},
  {id:4,title:'TRANSFORMERS',fontName:'Transformers Movie',fontClass:'fs-futuristic',cat:'futuristic',sz:'lg',mood:['futuristic','bold','metallic','robotic'],moodDesc:'외계 로봇의 기계적 구조와 금속 질감을 각진 형태로 구현한 하이테크 산세리프.',genre:'SF / 액션',director:'Michael Bay',year:2007,runtime:'144분',trivia:'마이클 베이 감독과 ILM의 협업으로 만들어진 변신 로봇들은 아카데미 시각효과상 후보에 올랐다. 실사와 CG를 결합한 변신 장면은 당시로선 전례 없는 기술적 도전이었다.',plot:'평범한 십대 소년 샘 위트위키는 자신의 낡은 자동차가 외계 로봇 범블비임을 알게 되면서, 수백만 년에 걸친 오토봇과 디셉티콘의 전쟁에 휘말린다. 디셉티콘의 지도자 메가트론은 지구에 숨겨진 큐브 형태의 에너지원 올스파크를 찾아 모든 기계를 자신의 군대로 만들려 한다. 샘은 군인들과 협력해 오토봇들과 함께 디셉티콘에 맞서고, 도시 전체가 거대 로봇들의 전쟁터로 변한다. 스펙터클한 시각 효과와 함께 정체성과 선택에 대한 이야기가 펼쳐지는 마이클 베이 감독의 대형 SF 액션이다.',line:'"I am Optimus Prime."'},
  {id:5,title:'ALIENS VS PREDATOR',fontName:'AVP',fontClass:'fs-futuristic',cat:'futuristic',sz:'md',mood:['futuristic','sharp','cyber','alien'],moodDesc:'우주선 외벽이나 외계 무기를 연상시키는 날카로운 슬릿 디테일의 산세리프.',genre:'SF / 액션 호러',director:'Paul W.S. Anderson',year:2004,runtime:'101분',trivia:'코믹스와 비디오 게임에서 시작된 두 괴수의 크로스오버를 스크린으로 옮긴 작품이다. 남극이라는 폐쇄적 공간 설정과 PG-13 등급은 공포 팬들 사이에서 찬반이 엇갈렸다.',plot:'억만장자 탐험가 찰스 웨이랜드는 남극 빙하 아래 3000피트 깊이에서 고대 피라미드를 발견하고 탐사대를 조직한다. 그러나 그 피라미드는 프레데터 종족이 인류 최초의 문명에게 지식을 전수하고, 그 대가로 에이리언을 사냥감으로 사용하던 고대의 사냥터였다. 탐사대가 피라미드를 활성화하면서 에이리언들이 깨어나고, 프레데터들이 사냥을 위해 지구에 도착한다. 인류학자 알렉사 우즈는 생존을 위해 적과도 손을 잡아야 하는 극한의 상황에 처하게 된다.',line:'"The enemy of my enemy is my friend."'},
  {id:6,title:'TERMINATOR',fontName:'Terminator',fontClass:'fs-futuristic',cat:'futuristic',sz:'md',mood:['futuristic','cyber','mechanical','cold'],moodDesc:'차갑고 기계적인 미래형 미니멀 산세리프.',genre:'SF / 액션',director:'James Cameron',year:1984,runtime:'107분',trivia:'제임스 카메론 감독이 약 640만 달러의 저예산으로 완성했지만 전 세계에서 7800만 달러 이상을 벌어들이며 SF 영화의 새로운 장을 열었다. 아놀드 슈워제네거의 차가운 사이보그 연기는 이후 그의 대표작이 되었다.',plot:'2029년 기계 지배 세계에서 인류 저항군의 지도자 존 코너는 승리를 눈앞에 두고 있다. 기계들은 마지막 수단으로 과거로 터미네이터를 보내 존 코너의 어머니 사라 코너를 제거하려 한다. 차갑고 냉혹한 사이보그 암살자는 현대 LA에서 무자비하게 목표물을 추적한다. 저항군 역시 카일 리스를 현재로 보내 사라를 보호하게 하고, 카일은 평범한 웨이트리스에 불과한 사라에게 자신이 낳을 아들이 인류의 운명을 결정할 존재임을 설명한다. 운명과 선택, 그리고 모성에 관한 이야기가 SF 액션 위에 펼쳐진다.',line:'"I\'ll be back."'},
  {id:7,title:'TRON',fontName:'Tron',fontClass:'fs-futuristic',cat:'futuristic',sz:'sm',mood:['futuristic','cyber','geometric','mechanical'],moodDesc:'전자회로 같은 기하학적 구조, 기계적인 SF 무드.',genre:'SF / 어드벤처',director:'Steven Lisberger',year:1982,runtime:'96분',trivia:'당시로선 파격적인 컴퓨터 그래픽을 대거 사용했지만, 아카데미 위원회는 \'컴퓨터를 쓴 것은 반칙\'이라는 이유로 시각효과상 후보에서 제외하는 해프닝이 있었다. 이후 디지털 영화 제작의 선구자로 재평가받는다.',plot:'소프트웨어 엔지니어이자 게임 개발자인 케빈 플린은 자신이 개발한 게임을 가로챈 동료에 대한 증거를 찾기 위해 회사 서버에 침입하려다가 MCP라는 악의적인 마스터 컨트롤 프로그램에 의해 디지털 세계 안으로 빨려 들어간다. 그곳은 프로그램들이 살아 숨 쉬는 전자 우주로, MCP의 독재 하에 억압받고 있는 세계다. 플린은 충성스러운 프로그램 트론과 손을 잡고 MCP를 무너뜨리기 위해 목숨을 건 전투에 나선다.',line:'"End of line."'},
  {id:8,title:'THE DAY AFTER TOMORROW',fontName:'Bank Gothic Pro Light',fontClass:'fs-minimal',cat:'futuristic',sz:'sm',mood:['futuristic','sleek','cold','disaster'],moodDesc:'차갑고 정제된 재난 SF 스타일의 극도로 절제된 산세리프.',genre:'SF / 재난',director:'Roland Emmerich',year:2004,runtime:'124분',trivia:'기후 변화라는 무거운 주제를 블록버스터 재난 영화의 틀에 담아내며 전 세계적인 환경 논쟁을 불러일으켰다. 압도적인 스케일의 자연재해 시각효과로 큰 흥행을 거두었다.',plot:'기후 학자 잭 홀은 지구 온난화로 인해 해류가 멈추면 순식간에 빙하기가 도래할 수 있다는 연구 결과를 발표하지만 무시당한다. 그리고 그 예측이 현실이 되기 시작한다. 슈퍼 토네이도가 로스앤젤레스를 강타하고, 뉴욕은 수십 미터의 해일에 잠기며, 북반구 전체가 영하 수십 도의 극한 냉기에 순식간에 얼어붙는다. 잭은 뉴욕에 갇힌 아들 샘을 구하기 위해 얼어붙은 대지를 가로질러 걸어가고, 샘은 도서관에서 살아남은 사람들과 함께 버티며 아버지를 기다린다.',line:'"We\'ll find a way. We always do."'},
  {id:9,title:'GALAXY QUEST',fontName:'SF Theramin Gothic',fontClass:'fs-futuristic',cat:'futuristic',sz:'sm',mood:['futuristic','cyber','geometric','retro-sci-fi'],moodDesc:'기하학적이고 전자적인 SF 느낌의 구조로 복고적 우주 탐험 감성을 담은 산세리프.',genre:'SF / 코미디',director:'Dean Parisot',year:1999,runtime:'102분',trivia:'스타트렉을 향한 애정 어린 패러디로 컬트적인 사랑을 받았으며, 시간이 지날수록 \'SF 코미디의 숨은 명작\'이라는 평가가 굳어졌다. 故 앨런 릭먼의 능청스러운 연기가 특히 호평받았다.',plot:'1978년에 종영한 SF 드라마의 출연 배우들은 팬 컨벤션을 전전하며 근근이 살아가고 있다. 그런데 어느 날 정말로 외계에서 온 방문자들이 나타난다. 타미아리언 종족은 드라마를 역사 다큐멘터리로 믿어왔고, 배우들에게 악의 제국으로부터 자신들을 구해달라고 간청한다. 연기력 하나 믿고 진짜 우주선에 탑승한 배우들은 생전 경험해보지 못한 진짜 전투를 치러야 한다. SF 장르와 팬덤 문화에 대한 따뜻한 애정과 유머가 담긴 컬트 명작이다.',line:'"Never give up! Never surrender!"'},
  // ── SHARP & BOLD CONDENSED
  {id:10,title:'DAREDEVIL',fontName:'Daredevil',fontClass:'fs-sharp',cat:'sharp-bold',sz:'xl',mood:['bold-condensed','sharp','dark-hero'],moodDesc:'세로로 길고 묵직한 서체에 날카로운 각과 칼날 같은 디테일을 더한 타이포.',genre:'슈퍼히어로 / 느와르',director:'Mark Steven Johnson',year:2003,runtime:'103분',trivia:'벤 애플렉이 시각장애를 가진 변호사이자 히어로 데어데블을 연기했다. 극장판이 혹평을 받자 감독판이 새롭게 편집되어 공개되며 평가가 엇갈렸다.',plot:'뉴욕 헬스 키친 출신의 청년 맷 머독은 어린 시절 화학 물질 사고로 시력을 잃었지만, 나머지 감각이 초인적으로 발달했다. 낮에는 가난한 사람들을 위해 싸우는 변호사로 살아가고, 밤에는 정의를 직접 실현하는 데어데블로 거리를 누빈다. 강력한 범죄 조직의 수장 킹핀과 맞서는 한편 엘렉트라와 사랑에 빠지지만, 그 사랑은 비극적인 결말을 향해 치닫는다. 맷은 법과 폭력, 정의와 복수 사이에서 끊임없는 모순을 껴안고 살아가야 한다.',line:'"The city doesn\'t deserve to be feared."'},
  {id:11,title:'MISSION IMPOSSIBLE',fontName:'Impossible',fontClass:'fs-sharp',cat:'sharp-bold',sz:'lg',mood:['tactical','condensed','stealthy','intense'],moodDesc:'압축된 구조감과 긴장감을 주는 첩보 액션 타이포.',genre:'액션 / 첩보',director:'Brian De Palma',year:1996,runtime:'110분',trivia:'1960년대 동명 TV 시리즈를 스크린으로 옮긴 작품으로, 톰 크루즈가 주연뿐 아니라 제작자로도 참여했다. 좁은 통제실에서 천장에 매달려 침투하는 장면은 영화사에 길이 남는 명장면이 되었다.',plot:'미국 최정예 첩보 조직 IMF의 요원 에단 헌트는 동유럽에서 기밀 파일을 탈취하는 임무를 수행하던 중 팀원 전원이 제거되는 충격적인 상황을 맞닥뜨린다. 유일하게 살아남은 그는 갑자기 동료들을 죽인 배신자로 몰리게 된다. 진범을 찾아 자신의 결백을 증명하기 위해 에단은 조직을 상대로 홀로 사투를 벌인다. 세계 각지를 무대로 펼쳐지는 숨 막히는 추격전과 첩보 작전 속에서, 누가 아군이고 누가 적인지 끝까지 알 수 없는 긴장감이 이어진다.',line:'"Your mission, should you choose to accept it..."'},
  {id:12,title:'TOMB RAIDER',fontName:'TR Heavy',fontClass:'fs-sharp',cat:'sharp-bold',sz:'md',mood:['aggressive','sharp','adventurous','action'],moodDesc:'강렬한 게임 액션 로고 느낌의 두껍고 압박감 있는 타이포.',genre:'액션 / 어드벤처',director:'Simon West',year:2001,runtime:'100분',trivia:'인기 비디오 게임 시리즈를 원작으로 하며, 안젤리나 졸리가 주연을 맡아 액션 스타로 자리매김하는 계기가 되었다. 게임 팬들의 기대 속에 개봉해 흥행에 성공했다.',plot:'영국 귀족 집안 출신의 고고학자이자 탐험가 라라 크로프트는 7년 전 행방불명된 아버지 리처드 크로프트의 흔적을 쫓아 일본 앞바다의 미지의 섬으로 향한다. 그 섬에는 수천 년 전 봉인된 죽음의 여신 히미코의 무덤이 있으며, 트리니티라는 비밀 조직이 그 힘을 악용하려 하고 있다. 험준한 정글과 함정으로 가득한 고대 유적을 헤쳐나가며 라라는 처음으로 진짜 생존의 공포를 경험한다.',line:'"My name is Lara Croft."'},
  {id:13,title:'007 GOLDENEYE',fontName:'007 GoldenEye',fontClass:'fs-sharp',cat:'sharp-bold',sz:'lg',mood:['modern','sharp','stealthy','sleek'],moodDesc:'세련되고 날카로운 90년대 첩보영화 무드.',genre:'스파이 / 액션',director:'Martin Campbell',year:1995,runtime:'130분',trivia:'피어스 브로스넌의 첫 번째 007 작품으로, 시리즈를 1990년대 감각에 맞게 재정비했다. 영화와 동시에 출시된 동명의 비디오 게임 역시 역대 최고의 콘솔 FPS 게임 중 하나로 꼽힌다.',plot:'소련 붕괴 이후의 혼란한 세계에서 영국 MI6 요원 제임스 본드는 골든아이라는 강력한 전자기 펄스 무기의 행방을 추적한다. 그 배후에는 놀랍게도 본드의 과거 파트너였던 알렉 트레벨리안이 있었다. 러시아 마피아와 결탁한 그는 런던 금융 시스템을 파괴해 세계 경제를 혼란에 빠뜨리려 한다. 냉전 이후의 새로운 국제 정세 속에서 본드는 전 동료와 목숨을 건 대결을 펼치며, 충성과 배신, 그리고 과거의 상처와 정면으로 마주한다.',line:'"The name\'s Bond. James Bond."'},
  {id:14,title:'CASINO ROYALE',fontName:'Casino Royale',fontClass:'fs-sharp',cat:'sharp-bold',sz:'md',mood:['modern','sharp','luxury','action'],moodDesc:'첩보원의 세련미와 카지노의 긴장감을 직선과 날카로운 세리프로 표현한 타이포.',genre:'스파이 / 스릴러',director:'Martin Campbell',year:2006,runtime:'144분',trivia:'다니엘 크레이그가 처음으로 제임스 본드를 맡으며 시리즈 전체를 한층 거칠고 현실적인 톤으로 재부팅했다. 이언 플레밍의 첫 소설을 원작으로 삼아 본드의 기원을 그렸다.',plot:'갓 00 요원 자격을 취득한 제임스 본드는 첫 공식 임무로 몬테네그로 카지노에서 벌어지는 고액 포커 토너먼트에 투입된다. 상대는 세계 테러 조직의 자금을 관리하는 르 쉬프르. 카드 게임 하나에 수백만 달러의 자금과 수많은 생명이 걸린 숨 막히는 대결이 시작된다. 임무 파트너 베스퍼 린드와 교감하며 차갑고 무감각한 살인 기계에서 감정을 지닌 인간으로 변화해 가던 본드는, 결국 배신과 상실을 경험하며 냉철한 스파이로 다시 굳어지게 된다.',line:'"The name\'s Bond. James Bond."'},
  {id:15,title:'PLANET OF THE APES',fontName:'Planet of the Apes',fontClass:'fs-sharp',cat:'sharp-bold',sz:'sm',mood:['bold-condensed','futuristic','geometric'],moodDesc:'강한 구조감과 압박감을 주는 SF 블록 타이포.',genre:'SF / 드라마',director:'Franklin J. Schaffner',year:1968,runtime:'112분',trivia:'결말부의 자유의 여신상 반전 장면은 영화사에 남는 충격적인 엔딩 중 하나로 꼽힌다. 아카데미 시상식에서 분장상 부문 명예상을 수상하며 특수분장 기술의 새 지평을 열었다.',plot:'우주 비행사 테일러는 시간 여행 임무 중 불시착해 낯선 행성에 내린다. 그곳에서는 인간과 놀랍도록 닮은 유인원들이 지배자로 군림하고, 인간들은 말 못하고 생각 없는 야만적 존재로 취급받으며 노예로 살아간다. 테일러는 포획되어 실험 대상이 되고, 인간의 언어를 구사하는 자신의 존재에 위협을 느낀 유인원 지배층과 충돌한다. 그리고 결말에서 그는 자신이 착륙한 이 행성의 진짜 정체를 마주하게 되는데, 그 충격적인 반전은 인류 문명과 핵전쟁에 대한 통렬한 비판이었다.',line:'"Get your stinking paws off me, you damned dirty ape!"'},
  // ── HORROR, SLASHER & DISTORTED
  {id:16,title:'FRIDAY THE 13TH',fontName:'Friday 13',fontClass:'fs-horror',cat:'horror',sz:'xl',mood:['drip-melt','sharp','slasher','horror'],moodDesc:'칼로 거칠게 난도질하여 붉은 피가 흘러내리는 정통 슬래셔 호러 서체.',genre:'슬래셔 / 공포',director:'Sean S. Cunningham',year:1980,runtime:'95분',trivia:'이후 12편 넘게 이어지는 슬래셔 프랜차이즈의 시작점이 된 작품으로, 톰 사비니의 특수분장이 장르의 표준을 세웠다. 케빈 베이컨의 초기 출연작 중 하나이기도 하다.',plot:'오랫동안 버려져 있던 크리스탈 레이크 캠프가 새롭게 개장을 준비한다. 의욕에 넘친 젊은 카운셀러들이 모여들지만, 캠프 주변에는 오래된 비극과 어두운 저주가 서려 있다. 밤이 깊어질수록 카운셀러들은 한 명씩 정체불명의 살인마에게 목숨을 잃어간다. 공포는 점점 고조되고, 생존자들은 출구도 탈출로도 없는 고립된 공간에서 새벽을 버텨야 한다. 이 영화는 슬래셔 장르의 원형을 만들어낸 작품으로, 이후 수십 년에 걸쳐 이어진 공포 영화의 시리즈를 낳았다.',line:'"Ki ki ki, ma ma ma."'},
  {id:17,title:'HELLRAISER',fontName:'Hellraiser',fontClass:'fs-horror',cat:'horror',sz:'lg',mood:['sharp','modern','bold-condensed'],moodDesc:'날카롭고 정제된 느낌이 주는 피비린내 나는 공포영화 세리프.',genre:'공포 / 초자연',director:'Clive Barker',year:1987,runtime:'94분',trivia:'클라이브 바커가 자신의 소설 \'지옥의 심장\'을 직접 영화화한 감독 데뷔작이다. 핀헤드라는 캐릭터는 이후 호러 장르를 대표하는 아이콘 중 하나로 자리잡았다.',plot:'고대의 퍼즐 상자 르마르샹의 설정을 풀면 다른 차원의 존재 세노바이트들이 소환된다. 이들은 쾌락과 고통의 경계를 지운 존재들로, 상자를 연 자를 그들만의 세계로 끌어들인다. 프랭크는 금기의 쾌락을 탐하다가 이 세계에 갇혔지만, 조카딸 코튼의 도움으로 인간 세계에 불완전하게 부활한다. 세노바이트들은 도망친 프랭크를 되찾기 위해 추적을 시작하고, 세상과 다른 차원의 경계는 점점 무너진다.',line:'"We have such sights to show you."'},
  {id:18,title:'ARMY OF DARKNESS',fontName:'Evil Dead',fontClass:'fs-horror',cat:'horror',sz:'md',mood:['sharp','bold-condensed','dark-fantasy'],moodDesc:'칼날 같은 스파이크가 돋보이는 정제된 호러 판타지 세리프.',genre:'호러 판타지 / 코미디',director:'Sam Raimi',year:1992,runtime:'81분',trivia:'이블 데드 시리즈의 세 번째 작품으로, 호러와 슬랩스틱 코미디를 절묘하게 섞은 컬트 클래식이다. 브루스 캠벨의 능청스러운 1인 액션 연기가 시리즈의 상징이 되었다.',plot:'현대 철물점 직원 애쉬 윌리엄스는 우연한 사건으로 1300년대 중세 영국으로 시간을 거슬러 올라간다. 그는 악의 사자를 소환하는 주문서 네크로노미콘과 마주하고, 실수로 악의 죽음의 병사들을 깨워버린다. 현대의 무기와 기지를 총동원해 중세 기사들과 함께 악마 군단과 맞서 싸우는 그의 여정은 공포와 블랙코미디가 기묘하게 뒤섞인 독특한 세계관을 형성한다. 현재로 돌아가기 위해서는 네크로노미콘의 주문을 외워야 하지만, 그 결과는 예상치 못한 방향으로 흘러간다.',line:'"Hail to the king, baby."'},
  {id:19,title:'ALIEN RESURRECTION',fontName:'Alien Resurrection',fontClass:'fs-horror',cat:'horror',sz:'lg',mood:['distorted','sharp','sci-fi-horror'],moodDesc:'미지의 생명체가 가진 기괴함과 긴장감을 담아 세로로 날카롭게 뻗어 있는 서체.',genre:'SF 호러 / 액션',director:'Jean-Pierre Jeunet',year:1997,runtime:'109분',trivia:'장 피에르 주네 감독이 메가폰을 잡으며 시리즈에 독특한 미장센을 더했다. 시고니 위버는 복제된 리플리를 연기하며 한층 변형된 캐릭터로 돌아왔다.',plot:'전작에서 사망한 엘렌 리플리가 200년 후, 그녀의 DNA를 복제한 실험 목적의 클론으로 다시 태어난다. 연구자들은 리플리의 몸 속에 있던 에이리언 여왕의 배아를 추출하는 데 성공하고, 리플리 클론에게는 에이리언의 산성 혈액과 강화된 신체 능력이 함께 이식된다. 이후 에이리언들이 탈출해 우주선 전체를 장악하고, 리플리는 밀수업자 집단과 함께 지구로 향하는 에이리언 함선에서 탈출하기 위해 싸운다.',line:'"I\'m the monster\'s mother."'},
  {id:20,title:'SCREAM',fontName:'Scream',fontClass:'fs-horror',cat:'horror',sz:'md',mood:['bold-condensed','aggressive','horror'],moodDesc:'단순하지만 강한 압박감과 날카로운 단면을 가진 호러 블록 구조.',genre:'슬래셔 / 공포',director:'Wes Craven',year:1996,runtime:'111분',trivia:'웨스 크레이븐 감독이 자기참조적 유머와 정통 슬래셔 공포를 결합해 장르를 부활시켰다. 드류 베리모어가 출연한 오프닝 시퀀스는 호러 영화 역사상 손꼽히는 충격적인 장면이다.',plot:'소도시의 여고생 시드니 프레스콧은 1년 전 어머니의 살해 사건이 미결로 남아있는 채로 불안한 일상을 보내고 있다. 갑자기 하얀 마스크를 쓴 고스트페이스라는 살인마가 나타나 주변 인물들을 하나씩 제거하기 시작한다. 범인은 공포 영화의 클리셰를 꿰뚫고 있으며, 마치 게임을 즐기듯 피해자를 농락한다. 시드니와 친구들은 살아남기 위해 범인의 정체를 추리하지만, 진범은 가장 가까운 곳에 있었다.',line:'"What\'s your favorite scary movie?"'},
  {id:21,title:'THE SHINING',fontName:'Shining NFI Demo',fontClass:'fs-horror',cat:'horror',sz:'md',mood:['aggressive','bold-condensed','unsettling'],moodDesc:'거칠고 두껍게 벽을 채우며 광기를 표현하는 호러 타이포.',genre:'공포 / 심리 스릴러',director:'Stanley Kubrick',year:1980,runtime:'146분',trivia:'스티븐 킹의 동명 소설을 원작으로 하지만, 원작자 본인은 영화화 결과에 불만을 표한 것으로 유명하다. 잭 니콜슨의 광기 어린 연기와 오버룩 호텔의 미로 같은 복도는 공포영화의 시각적 교과서가 되었다.',plot:'작가로서의 꿈을 다시 불태우고 싶은 잭 토렌스는 가족을 이끌고 콜로라도의 오버룩 호텔 겨울 관리인을 자원한다. 고립된 설원 속 거대한 호텔은 어딘가 음산하고, 영적 감수성이 남다른 어린 아들 대니는 과거 이곳에서 벌어진 비극을 환상 속에서 목격한다. 겨울이 길어질수록 잭은 점점 이상해지고, 호텔 곳곳에서 과거의 유령들이 그를 잡아당기듯 속삭인다. 결국 도끼를 들고 아내와 아들을 쫓기 시작한 잭과 눈 덮인 미로에서 살아남으려는 가족의 공포가 절정을 향해 치닫는다.',line:'"All work and no play makes Jack a dull boy."'},
  {id:22,title:'GOTHIKA',fontName:'Gothika',fontClass:'fs-distorted',cat:'horror',sz:'sm',mood:['distorted','handwriting','drip-melt'],moodDesc:'벽이나 바닥에 피와 손톱으로 거칠게 긁어 쓴 듯한 공포감.',genre:'공포 / 스릴러',director:'Mathieu Kassovitz',year:2003,runtime:'98분',trivia:'할리 베리가 정신병원에 갇힌 의사를 연기하며 심리 스릴러와 초자연적 공포를 결합했다. 의외의 반전을 향해 달려가는 전개로 개봉 당시 화제를 모았다.',plot:'명망 있는 정신과 의사 미란다 그레이는 어느 날 밤 빗속에서 한 소녀를 만난 후 의식을 잃는다. 눈을 뜨니 그녀는 자신이 일하던 바로 그 정신병원에 환자로 입원해 있었다. 더 충격적인 것은, 그녀가 사랑하는 남편을 살해한 혐의를 받고 있다는 사실이었다. 기억이 없는 미란다 앞에 정체불명의 유령 소녀가 계속 나타나고, 그녀는 자신이 저지르지 않은 범죄의 진실을 파헤치기 위해 유령이 전하려는 메시지를 해독하려 한다.',line:'"What do you see when you look at me?"'},
  {id:23,title:'SE7EN',fontName:'Se7en',fontClass:'fs-distorted',cat:'horror',sz:'sm',mood:['distorted','rough','chaotic'],moodDesc:'번지고 찌그러진 듯한 범죄자의 불안정한 심리 상태를 담은 형태.',genre:'범죄 / 스릴러',director:'David Fincher',year:1995,runtime:'127분',trivia:'데이빗 핀처 감독 특유의 어둡고 음울한 색감이 돋보이는 작품으로, \'상자 안에 무엇이 들었는가\'라는 결말은 스릴러 영화 역사상 손꼽히는 충격적 장면으로 남아있다. 브래드 피트와 모건 프리먼의 케미스트리도 호평받았다.',plot:'은퇴를 열흘 앞둔 노련한 형사 윌리엄 서머셋은 마지막 파트너로 패기 넘치는 신참 데이빗 밀스와 팀을 이루게 된다. 이들 앞에 나타난 사건은 7대 죄악을 테마로 한 일련의 연쇄 살인이다. 범인은 자신의 행위를 일종의 도덕적 심판으로 간주하며 치밀하게 계획을 실행한다. 두 형사가 범인을 추격하는 과정에서 세계의 부패와 인간 본성에 대한 냉소적인 철학이 충돌하고, 결말은 밀스 형사에게 씻을 수 없는 상처를 남기는 비극으로 마무리된다.',line:'"What\'s in the box?!"'},
  // ── EPIC & MYTHIC FANTASY
  {id:24,title:'CHRONICLES OF NARNIA',fontName:'Narnia BLL',fontClass:'fs-epic',cat:'epic',sz:'xl',mood:['sharp','elegant','mythic-fantasy'],moodDesc:'고전적인 서양 검이나 고대 유물의 장식을 닮은 날카롭고 섬세한 전설풍 판타지 서체.',genre:'판타지 / 어드벤처',director:'Andrew Adamson',year:2005,runtime:'143분',trivia:'C.S. 루이스의 동명 판타지 소설을 원작으로 하며, 틸다 스윈튼이 연기한 하얀 마녀가 강렬한 인상을 남겼다. 아카데미 분장상을 수상했다.',plot:'제2차 세계 대전이 한창이던 시절, 런던을 떠나 시골 별장으로 피신한 페벤시 남매는 오래된 옷장 속에서 눈이 가득한 신비의 왕국 나니아로 통하는 문을 발견한다. 나니아는 하얀 마녀의 영원한 겨울 저주 아래 신음하고 있으며, 남매들은 예언된 구원자들로 불린다. 위대한 사자 아슬란의 안내 아래 남매들은 용기와 희생, 그리고 믿음의 의미를 배우며 나니아의 왕과 여왕으로 성장해간다.',line:'"Courage, dear heart."'},
  {id:25,title:'LORD OF THE RINGS',fontName:'Ringbearer',fontClass:'fs-epic',cat:'epic',sz:'lg',mood:['epic','fantasy','ancient','mythical'],moodDesc:'고대 엘프 문서나 마법 반지에 각인된 듯한 판타지 세리프.',genre:'판타지 / 어드벤처',director:'Peter Jackson',year:2001,runtime:'178분',trivia:'피터 잭슨 감독이 뉴질랜드 전역에서 촬영한 3부작의 시작으로, 1편만으로 아카데미 4개 부문을 수상했다. 시리즈 전체로는 17개의 오스카 트로피를 거머쥐며 판타지 영화의 위상을 바꿔놓았다.',plot:'마법사 간달프로부터 자신이 소유한 반지가 세계를 지배하는 힘의 반지임을 알게 된 호빗 프로도 배긴스는, 그 반지를 파괴하기 위해 악의 땅 모르도르로 향하는 여정을 시작한다. 인간, 엘프, 드워프, 마법사 등으로 구성된 반지 원정대가 그와 함께하지만, 반지의 유혹은 원정대 구성원들 사이에서도 균열을 만들어낸다. 가장 작고 평범한 존재가 세계의 운명을 바꿀 수 있다는 희망의 이야기다.',line:'"Even the smallest person can change the course of the future."'},
  {id:26,title:'AVATAR',fontName:'Papyrus',fontClass:'fs-epic',cat:'epic',sz:'md',mood:['soft','ethnic','mystic','organic'],moodDesc:'자연스러운 질감과 신비로운 고대 문명 무드의 오가닉 세리프.',genre:'SF / 판타지',director:'James Cameron',year:2009,runtime:'162분',trivia:'제임스 카메론 감독이 모션 캡처와 3D 기술을 한 단계 끌어올린 작품으로, 개봉 당시 역대 최고 흥행 기록을 세웠다. 시각효과, 촬영, 미술 부문 등 아카데미 3개 부문을 수상했다.',plot:'척추를 다쳐 하반신이 마비된 전직 해병 제이크 설리는 판도라 행성 원주민 나비족의 육체를 원격 조종하는 아바타 프로그램에 참여한다. 처음에는 군사적 목적의 정보 수집이 임무였지만, 나비족 여성 네이티리와 깊은 유대를 나누며 그들의 삶과 철학에 공감하게 된다. 지구 기업이 나비족의 땅을 파괴하기 위해 폭력을 감행하자, 제이크는 군대와 기업에 맞서 판도라를 지키기 위해 나선다. 자연과 생명의 연결, 그리고 식민주의에 대한 날카로운 비판이 담긴 시각적 걸작이다.',line:'"I see you."'},
  {id:27,title:'THE DARK CRYSTAL',fontName:'Dark Crystal',fontClass:'fs-epic',cat:'epic',sz:'md',mood:['fantasy','mystical','distorted','ancient'],moodDesc:'장식적이고 신비로운 곡선이 돋보이는 올드 판타지 세리프.',genre:'판타지 / 어드벤처',director:'Jim Henson & Frank Oz',year:1982,runtime:'93분',trivia:'짐 헨슨과 프랭크 오즈가 만든, 등장인물 전원이 정교한 인형으로 구현된 독특한 다크 판타지다. 이후 넷플릭스 프리퀄 시리즈로도 제작될 만큼 컬트적인 팬덤을 형성했다.',plot:'수정 행성에 군림하는 사악한 스케시스들은 깨진 수정의 힘으로 영생을 유지하며 세상의 균형을 무너뜨리고 있다. 마지막 젤플링인 젠은 현자에게서 부서진 수정 조각을 찾아 수정 집회의 날까지 복원해야 한다는 예언을 받는다. 그는 또 다른 젤플링 키라와 그녀의 동반자 퍼기나트와 함께 위험천만한 여정을 떠난다. 스케시스들의 끈질긴 추격을 피하며 나아간 그들의 여정은 세계의 균형이 어떻게 회복될 수 있는지를 신화적 언어로 이야기한다.',line:'"Only by joining together can there be wholeness."'},
  {id:28,title:'VAN HELSING',fontName:'Van Helsing',fontClass:'fs-epic',cat:'epic',sz:'sm',mood:['gothic','fantasy','sharp','aggressive'],moodDesc:'뱀파이어 헌터의 날카로운 무기를 연상시키는 고딕 액션 판타지 무드.',genre:'액션 / 판타지',director:'Stephen Sommers',year:2004,runtime:'131분',trivia:'드라큘라, 프랑켄슈타인, 늑대인간 등 고전 유니버설 괴물들을 한 작품에 모은 크로스오버 시도였다. 휴 잭맨이 괴물 사냥꾼 반 헬싱을 연기했다.',plot:'19세기 말, 가브리엘 반 헬싱은 교황청 비밀 조직의 괴물 사냥꾼으로 활동하며 세상의 어둠을 제거하는 임무를 수행한다. 트랜실바니아로 파견된 그는 드라큘라 백작이 괴물들의 군대를 키워 세계를 정복하려는 음모를 꾸미고 있다는 사실을 알게 된다. 드라큘라는 인조인간 프랑켄슈타인과 늑대인간을 통해 자신의 자손들에게 생명을 불어넣으려 하고, 반 헬싱은 안나 발레리우스 공주와 힘을 합쳐 이 계획을 저지하려 한다.',line:'"This is the part where you run away."'},
  {id:29,title:'DOGMA',fontName:'Avqest',fontClass:'fs-epic',cat:'epic',sz:'sm',mood:['religious','symbolic','mystical','ancient'],moodDesc:'종교적 성물이나 고대 상징을 형상화한 신비로운 세리프.',genre:'코미디 / 판타지',director:'Kevin Smith',year:1999,runtime:'130분',trivia:'케빈 스미스 감독이 종교를 소재로 한 풍자 코미디로, 개봉 전부터 종교 단체들의 항의를 받으며 큰 화제를 모았다. 알란 릭먼, 벤 애플렉, 맷 데이먼 등 화려한 출연진이 눈길을 끌었다.',plot:'지금으로부터 오래전, 두 천사 바르텔비와 로키가 신의 뜻을 어기고 지상으로 추방당해 인간 세계에 갇혀 있다. 그들은 뉴저지의 한 교회가 선포한 면죄 의식을 통해 천국으로 돌아가려는 계획을 세운다. 그러나 이것이 실현되면 창조 자체의 기반이 무너질 수 있다. 하늘은 우편으로 예언자를 보내 이를 막을 평범한 여성 베서니를 찾아내고, 그녀는 자신도 모르던 신성한 혈통과 사명을 짊어지게 된다.',line:'"I have issues with anyone who treats God as a burden instead of a blessing."'},
  // ── ELEGANT, CLASSIC & NOIR
  {id:30,title:'TITANIC',fontName:'Trajan Bold',fontClass:'fs-elegant',cat:'elegant',sz:'xl',mood:['modern','elegant','luxury','epic'],moodDesc:'고대 로마 비석 각인에서 유래하여 거대한 선박의 클래식한 품격과 비극을 담은 정제된 세리프.',genre:'로맨스 / 드라마',director:'James Cameron',year:1997,runtime:'195분',trivia:'아카데미 14개 부문 후보에 올라 11개 부문을 석권하며 당시 최다 수상 기록과 타이를 이뤘다. 개봉 당시 전 세계 박스오피스 1위 자리를 10년 넘게 지킨 흥행 신화의 주인공이다.',plot:'1912년 4월, 세계 최대의 초호화 여객선 타이타닉호가 영국 사우샘프턴을 출발해 뉴욕으로 첫 항해에 나선다. 1등석 승객인 상류층 여성 로즈와 카드 도박으로 표를 손에 넣은 가난한 화가 청년 잭은 우연히 만나 금지된 사랑에 빠진다. 출발 나흘 만에 선박은 빙산과 충돌하고, 세계에서 가장 안전하다 여겨졌던 배는 차가운 북대서양 심해로 가라앉기 시작한다. 사랑과 계급, 운명과 희생이 뒤엉킨 이 비극은 제임스 카메론 감독이 실제 역사적 사건 위에 인간의 보편적 감정을 쌓아 올린 서사 영화의 걸작이다.',line:'"I\'m the king of the world!"'},
  {id:31,title:'THE GODFATHER',fontName:'Corleone',fontClass:'fs-noir',cat:'elegant',sz:'lg',mood:['noir','sharp','vintage','power'],moodDesc:'마피아의 중후함과 클래식한 고급스러움을 담은 강한 세리프.',genre:'범죄 / 드라마',director:'Francis Ford Coppola',year:1972,runtime:'175분',trivia:'아카데미 작품상, 남우주연상, 각색상을 수상했으며, 미국영화연구소(AFI)가 선정한 \'역대 최고의 영화\' 목록에서 항상 최상위권에 오른다. 말론 브란도의 마이클 콜레오네 연기는 영화사에 길이 남는 명연기로 꼽힌다.',plot:'1945년 뉴욕, 미국 내 최대 마피아 패밀리를 이끄는 돈 비토 코를레오네는 노련한 카리스마로 패밀리의 균형을 유지한다. 마약 사업을 거절한 것이 계기가 되어 경쟁 패밀리의 암살 시도를 받고 치명상을 입는다. 군인 출신의 막내 아들 마이클은 처음에는 패밀리의 일에서 거리를 두려 했지만, 아버지를 지키고 가족을 보호하기 위해 점점 깊이 빠져들게 된다. 그의 변화는 순수한 청년에서 냉혹한 마피아 대부로의 변신을 그리며, 권력과 가족, 명예와 죄악의 이야기를 이탈리아 이민자 사회를 배경으로 펼쳐낸다.',line:'"I\'m gonna make him an offer he can\'t refuse."'},
  {id:32,title:'BLACK SWAN',fontName:'Trajan Pro',fontClass:'fs-elegant',cat:'elegant',sz:'md',mood:['elegant','melancholic','eerie','noir'],moodDesc:'우아하면서도 내면의 불안과 서늘하고 어두운 분위기를 담은 정제된 세리프.',genre:'스릴러 / 드라마',director:'Darren Aronofsky',year:2010,runtime:'108분',trivia:'나탈리 포트만이 발레리나의 광기와 강박을 연기하며 아카데미 여우주연상을 수상했다. 다렌 아로노프스키 감독 특유의 신경증적인 연출이 호평받았다.',plot:'뉴욕의 발레단에서 백조의 호수 주역 발레리나를 꿈꾸는 니나는 마침내 주인공 자리를 얻는다. 그러나 순결하고 완벽한 흰 백조 역할은 완벽하게 소화하지만, 욕망과 어둠을 표현해야 하는 검은 백조 역할에는 한계를 드러낸다. 안무 감독은 내면의 어두운 면을 끌어내라고 압박하고, 야성적인 새 단원 릴리는 경쟁 상대인 동시에 니나가 억눌러온 자아처럼 보인다. 완벽을 향한 강박이 극으로 치달으면서 니나는 현실과 환상, 자아와 타자의 경계가 무너지는 것을 경험한다.',line:'"I felt it. Perfect. I was perfect."'},
  {id:33,title:'CATWOMAN',fontName:'Catwoman',fontClass:'fs-noir',cat:'elegant',sz:'sm',mood:['sleek','sharp','feminine','noir'],moodDesc:'고양이 발톱 같은 날렵한 곡선 포인트가 들어간 세련된 세리프.',genre:'슈퍼히어로 / 느와르',director:'Pitof',year:2004,runtime:'104분',trivia:'흥행과 비평 양면에서 모두 참패하며 골든 라즈베리 시상식에서 최악의 영화상을 비롯해 다수의 부문을 수상하는 불명예를 안았다. 할리 베리는 직접 시상식에 참석해 트로피를 수상하는 유머로 화제가 되기도 했다.',plot:'메가코스메틱스에서 홍보 디자이너로 일하는 페이션스 필립스는 우연히 회사의 위험한 비밀을 알게 된다. 새로 출시되는 뷰티 제품이 피부를 영구적으로 손상시킨다는 사실을 발견한 그녀는 살해당하지만, 신비로운 고양이에게서 생명력을 받아 다시 깨어난다. 이제 그녀는 고양이의 민첩성과 직감을 지닌 캣우먼으로 거듭나며, 자신을 죽인 세력과 맞서는 여정을 시작한다.',line:'"Life\'s a bitch. Now so am I."'},
  {id:34,title:'LION KING',fontName:'Lion King',fontClass:'fs-elegant',cat:'elegant',sz:'md',mood:['majestic','elegant','organic','epic'],moodDesc:'광활한 대자연과 왕권의 웅장함을 담은 클래식 세리프.',genre:'애니메이션 / 드라마',director:'Roger Allers & Rob Minkoff',year:1994,runtime:'88분',trivia:'디즈니 르네상스를 대표하는 작품으로, 아카데미 주제가상(\'Can You Feel the Love Tonight\')과 음악상을 수상했다. 이후 브로드웨이 뮤지컬로도 제작되어 지금까지 장기 공연 중이다.',plot:'아프리카 초원의 왕국 프라이드 랜드를 다스리는 왕 무파사에게는 어린 아들 심바가 있다. 야망으로 눈이 먼 삼촌 스카는 권좌를 빼앗기 위해 무파사를 살해하고, 심바에게 죄책감을 심어 왕국에서 추방한다. 혼자 광야를 떠돌던 심바는 미어캣 티몬과 혹멧돼지 품바와 함께 근심 없는 삶을 살지만, 아버지의 영혼이 별에서 나타나 책임을 상기시킨다. 심바는 진정한 자아와 왕으로서의 운명을 받아들이고 왕국을 되찾기 위해 돌아온다.',line:'"Remember who you are."'},
  // ── RETRO, GROOVY & KITCH
  {id:35,title:'AUSTIN POWERS',fontName:'Action Is',fontClass:'fs-groovy',cat:'retro',sz:'xl',mood:['groovy','kitch','retro-pop','psychedelic'],moodDesc:'소용돌이 장식과 볼륨감이 돋보이는 60년대풍 싸이케델릭 팝아트 서체.',genre:'코미디 / 액션',director:'Jay Roach',year:1997,runtime:'89분',trivia:'마이크 마이어스가 1인 2역으로 주연을 맡은 스파이 영화 패러디로, 1960년대 풍자에서 시작해 장기 흥행 프랜차이즈로 발전했다. \'Yeah, baby!\' 등 수많은 유행어를 남겼다.',plot:'1960년대 런던에서 가장 섹시한 스파이로 활약하던 오스틴 파워스는 숙적 닥터 이블을 쫓다가 냉동 보존되고, 30년 뒤인 1997년에 깨어난다. 세상은 완전히 바뀌었지만 오스틴은 여전히 60년대 감각으로 세상을 대한다. 닥터 이블 역시 냉동에서 깨어나 지구를 인질로 삼는 황당한 계획을 세우고, 오스틴은 MI6 요원 바네사 켐프와 함께 세계 정복 음모를 저지하기 위해 나선다. 냉전 시대 스파이 영화의 과장된 클리셰와 60년대 팝 문화를 향한 깊은 애정과 조롱이 공존하는 코미디 걸작이다.',line:'"Yeah, baby! Yeah!"'},
  {id:36,title:'BACK TO THE FUTURE',fontName:'Back to the Future',fontClass:'fs-gritty',cat:'retro',sz:'lg',mood:['retro','futuristic','dynamic','speed'],moodDesc:'오른쪽으로 강하게 기운 입체적 구조로 속도감을 준 80년대 SF 산세리프.',genre:'SF / 어드벤처',director:'Robert Zemeckis',year:1985,runtime:'116분',trivia:'로버트 저메키스 감독의 시간여행 SF 코미디로, 드로리안 자동차는 이후 대중문화의 상징적인 아이콘이 되었다. 아카데미 음향편집상을 수상했다.',plot:'1985년 캘리포니아의 17세 고등학생 마티 맥플라이는 괴짜 과학자 브라운 박사가 드로리안 자동차로 만든 타임머신을 타고 우연히 1955년으로 이동한다. 그런데 그곳에서 미래의 아버지 조지가 어머니 로레인에게 고백하기 전에 어머니의 마음이 마티에게 쏠리는 위기가 발생한다. 마티는 부모님의 인연을 되살리는 동시에 미래로 돌아갈 방법을 찾아야 하고, 1955년의 브라운 박사와 힘을 합쳐 번개 에너지를 이용한 대탈출 계획을 세운다.',line:'"Roads? Where we\'re going we don\'t need roads."'},
  {id:37,title:'GHOSTBUSTERS',fontName:'Ghostbusters',fontClass:'fs-playful',cat:'retro',sz:'md',mood:['retro','playful','kitch','fun'],moodDesc:'유령 소동의 쾌활함을 담아 두껍고 유머러스하게 볼륨감을 준 80년대 복고풍 산세리프.',genre:'코미디 / 판타지',director:'Ivan Reitman',year:1984,runtime:'105분',trivia:'빌 머레이를 비롯한 코미디 배우들이 출연한 초자연 코미디의 고전으로, 동명의 테마곡은 빌보드 차트 1위를 기록했다. 이후 만화 시리즈와 속편, 리부트로 이어지는 거대한 프랜차이즈가 되었다.',plot:'초자연 현상을 연구하던 콜롬비아 대학의 세 교수 피터, 레이먼드, 에곤은 학교에서 쫓겨나자 뉴욕에 유령 퇴치 사업을 시작한다. 처음에는 비웃음을 받던 고스트버스터즈는 유령 출몰이 급격히 늘어나면서 스타 기업으로 성장한다. 알고 보니 도심 한복판의 한 아파트가 고대 신을 소환하는 관문이었고, 대규모 유령 침공이 뉴욕을 집어삼키려 한다. 팀원들은 개인적 이해관계와 방해하는 정부 기관을 뚫고 세상을 구하기 위해 거대한 악신과 맞서게 된다.',line:'"Who ya gonna call? Ghostbusters!"'},
  {id:38,title:'A CLOCKWORK ORANGE',fontName:'Timepiece',fontClass:'fs-abril',cat:'retro',sz:'md',mood:['experimental','distorted','psychedelic','70s'],moodDesc:'기하학적 기호가 결합된 70년대 디스토피아풍 싸이케델릭 서체.',genre:'사이코 드라마',director:'Stanley Kubrick',year:1971,runtime:'136분',trivia:'앤서니 버지스의 동명 소설을 원작으로 한 스탠리 큐브릭 감독의 문제작으로, 개봉 당시 폭력성 논란으로 영국에서 한동안 상영이 금지되기도 했다. 독창적인 비주얼과 음악 사용으로 이후 수많은 작품에 영향을 주었다.',plot:'가까운 미래, 영국의 청년 알렉스 드라지는 동료 드루그들과 함께 폭력과 절도, 그리고 클래식 음악을 동등하게 사랑하는 반사회적 삶을 산다. 결국 살인 혐의로 체포된 그는 사회 복귀 프로그램의 일환으로 루도비코 요법이라는 조건반사 치료를 받게 된다. 이 치료는 폭력과 성적 충동을 자극만 해도 구역질이 나도록 만드는 것으로, 인간의 자유 의지와 도덕적 선택을 박탈한다. 치료 후 무방비 상태가 된 알렉스는 과거 피해자들로부터 복수를 당하게 되고, 영화는 국가 권력의 통제와 개인의 자유 사이의 철학적 딜레마를 날카롭게 제시한다.',line:'"There was me, that is Alex, and my three droogs."'},
  {id:39,title:'MARS ATTACKS',fontName:'Mars Attacks',fontClass:'fs-groovy',cat:'retro',sz:'sm',mood:['retro','campy','alien','kitch'],moodDesc:'괴상하고 장난스러운 B급 SF 영화 감성의 키치한 서체.',genre:'SF 코미디',director:'Tim Burton',year:1996,runtime:'106분',trivia:'팀 버튼 감독이 화성인 침공이라는 B급 SF의 클리셰를 초호화 캐스팅으로 비틀어낸 블랙 코미디다. 잭 니콜슨이 1인 2역을 맡는 등 스타들의 카메오 출연이 화제였다.',plot:'화성에서 거대 함선을 타고 지구에 도착한 외계인들은 평화로운 교신을 약속하지만, 무자비한 파괴와 학살을 시작한다. 미국 대통령은 외교적 해결을 시도하지만 외계인들은 점점 더 대담하게 도시를 불태우고 인류를 농락한다. 군인, 과학자, 유명인, 평범한 시민들이 각자의 방식으로 침공에 반응하고 생존을 위해 버둥댄다. 팀 버튼 감독은 1950년대 B급 SF 영화의 정서를 현대적으로 재해석하며, 인류의 오만함과 어리석음을 블랙유머로 통렬하게 풍자한다.',line:'"We come in peace. Don\'t run. We are your friends."'},
  {id:40,title:'SHAUN OF THE DEAD',fontName:'Shaun of the Dead',fontClass:'fs-blackops',cat:'retro',sz:'sm',mood:['bold-condensed','gritty','horror-comedy'],moodDesc:'마모되고 뜯겨나간 질감의 B급 코믹 호러 포스터 서체.',genre:'코미디 / 좀비 호러',director:'Edgar Wright',year:2004,runtime:'99분',trivia:'에드가 라이트 감독의 \'코넷토 3부작\' 첫 작품으로, 좀비 영화와 로맨틱 코미디를 결합한 \'좀-롬-코\' 장르를 개척했다. 사이먼 페그와 닉 프로스트의 코믹 호흡이 호평받았다.',plot:'런던 남부의 평범한 가전제품 판매원 숀은 꿈도 없고 게으름뱅이 룸메이트 에드와 어울리며 무기력한 일상을 보낸다. 여자친구 리즈에게 이별을 통보받은 다음 날 아침, 그는 도시 전체가 좀비 아포칼립스에 빠졌다는 사실을 뒤늦게 깨닫는다. 숀은 어머니와 리즈, 친구들을 구해내고 단골 술집 윈체스터에서 함께 버티겠다는 계획을 세운다. 전혀 영웅답지 않은 남자가 극한의 상황에서 사랑과 우정과 책임을 배워가는 이 영화는 공포와 코미디를 완벽하게 합친 좀비 코미디 장르의 교과서로 불린다.',line:'"You\'ve got red on you."'},
  {id:41,title:'WILLY WONKA',fontName:'Willy Wonka',fontClass:'fs-groovy',cat:'retro',sz:'sm',mood:['whimsical','playful','groovy','magical','kitch'],moodDesc:'정형화되지 않은 비틀린 형태로 상상력을 자극하는 달콤하고 키치한 동화 무드.',genre:'판타지 / 가족',director:'Mel Stuart',year:1971,runtime:'100분',trivia:'로알드 달의 동명 소설을 원작으로 하며, 진 와일더의 윌리 웡카 연기와 \'Pure Imagination\'은 지금까지도 사랑받는 컬트 클래식이다. 개봉 당시에는 흥행 성적이 부진했지만 TV 방영을 통해 점차 명작 반열에 올랐다.',plot:'가난하지만 착한 마음씨를 가진 소년 찰리 버켓은 웡카 초콜릿 공장 다섯 장의 황금 티켓 중 하나를 손에 쥐고 할아버지와 함께 공장 견학에 나선다. 편심 가득한 공장주 윌리 웡카는 이상하고도 매혹적인 공간을 아이들에게 안내하며, 각자의 결점이 드러날 때마다 믿을 수 없는 방식으로 응보를 받는다. 찰리만이 욕심 부리지 않고 끝까지 남게 되고, 웡카는 자신의 진짜 후계자를 찾고 있었음을 고백한다.',line:'"We are the music makers... and we are the dreamers of dreams."'},
  // ── ADVENTUROUS & RAW GRITTY
  {id:42,title:'GODZILLA',fontName:'Plain O Matic',fontClass:'fs-blackops',cat:'gritty',sz:'xl',mood:['bold-condensed','distorted','monster','epic'],moodDesc:'거대 괴수의 피부처럼 투박하고 거친 질감을 표현한 묵직한 파괴력의 세리프.',genre:'SF / 재난',director:'Roland Emmerich',year:1998,runtime:'139분',trivia:'롤랜드 에머리히 감독이 일본 특촬물의 고질라를 할리우드식 대형 도마뱀으로 재해석했다. 원작 팬들의 비판에도 불구하고 흥행에는 성공했으며, 이후 정통 고질라 영화들과 차별화된 시도로 평가된다.',plot:'태평양 한복판에서 알 수 없는 지진과 방사선 이상 징후가 포착된다. 핵폐기물 처리 과학자 조 브로디는 오래전 이 현상으로 아내를 잃었고, 수십 년간 진실을 추적해왔다. 그의 아들 포드가 현장에 도착했을 때 두 종류의 거대 생명체가 깨어나 인류 문명을 위협하기 시작한다. 그리고 그 무엇도 막지 못하는 어둠 속에서 또 다른 원시적 존재, 고지라가 바다에서 떠오른다. 고지라는 인류의 적이 아니라 자연의 균형을 유지하는 지구의 힘이었다.',line:'"Size does matter."'},
  {id:43,title:'FIGHT CLUB',fontName:'Fight This',fontClass:'fs-blackops',cat:'gritty',sz:'lg',mood:['condensed','rebellious','raw','masculine'],moodDesc:'사회의 무질서를 상징하듯 페인트로 투박하고 거칠게 찍어낸 반항적 압축 타이포.',genre:'스릴러 / 드라마',director:'David Fincher',year:1999,runtime:'139분',trivia:'척 팔라닉의 동명 소설을 원작으로 하며, 개봉 당시에는 흥행 부진을 겪었지만 비디오와 DVD를 통해 폭발적인 인기를 얻은 대표적인 컬트 클래식이다. 데이빗 핀처 특유의 거친 영상미와 사회 비판적 메시지가 짙게 깔려 있다.',plot:'이름도 없는 화자는 소비 사회 속 무의미한 삶에 지쳐 불면증을 앓는다. 출장길에 우연히 만난 카리스마 넘치는 비누 장수 타일러 더든과 친구가 되고, 술집 주차장에서 시작한 주먹 다툼은 이내 지하 격투 클럽으로 발전한다. 남자들은 이곳에서 고통을 통해 살아있음을 느끼고 일상의 억압을 털어낸다. 그러나 파이트 클럽은 점점 과격한 무정부주의 단체로 변모하고, 화자는 타일러의 진짜 정체에 대한 충격적인 진실과 마주하게 된다.',line:'"The first rule of Fight Club is: You do not talk about Fight Club."'},
  {id:44,title:'APOCALYPSE NOW',fontName:'Apocalypse Now',fontClass:'fs-marker',cat:'gritty',sz:'md',mood:['distorted','handwriting','raw','chaotic'],moodDesc:'전쟁의 광기와 생생한 파멸을 담아 맹렬하게 휘갈겨 쓴 거친 붓글씨.',genre:'전쟁 / 드라마',director:'Francis Ford Coppola',year:1979,runtime:'147분',trivia:'베트남전을 배경으로 한 촬영 과정 자체가 또 하나의 전쟁이었다는 평을 들을 만큼 악명 높은 제작기로 유명하며, 이는 다큐멘터리 \'하트 오브 다크니스\'로도 만들어졌다. 칸 영화제 황금종려상을 수상했다.',plot:'베트남 전쟁이 한창인 시절, 특수부대 요원 윌라드 대위는 캄보디아 국경 너머 정글 깊숙이 은거하며 독자적인 왕국을 세운 커츠 대령을 찾아 제거하는 극비 임무를 부여받는다. 보트를 타고 메콩 강을 거슬러 올라가는 여정에서 윌라드는 전쟁의 광기와 참혹함을 하나씩 목격한다. 대규모 헬기 공격, 정글 쇼, 죽음이 일상이 된 마지막 전초 기지를 지나며 그는 점점 커츠의 논리에 가까워진다. 조지프 콘래드의 소설 어둠의 심연을 바탕으로 한 이 영화는 인간 내면의 어둠과 전쟁이 어떻게 이성을 무너뜨리는지를 서사시적으로 그려낸다.',line:'"The horror... the horror."'},
  {id:45,title:'PIRATES OF THE CARIBBEAN',fontName:'Caribbean',fontClass:'fs-gritty',cat:'gritty',sz:'md',mood:['vintage','adventurous','distressed','fantasy'],moodDesc:'낡은 해적 지도나 오래된 보물상자 같은 거친 빈티지 세리프.',genre:'어드벤처 / 판타지',director:'Gore Verbinski',year:2003,runtime:'143분',trivia:'디즈니랜드의 놀이기구를 원작으로 한 영화로는 이례적으로 큰 성공을 거두며 대형 프랜차이즈의 시작이 되었다. 조니 뎁의 잭 스패로우 선장 연기는 아카데미 남우주연상 후보에 오를 만큼 독창적이었다.',plot:'영국 해군 총독의 딸 엘리자베스 스완은 어린 시절 바다에서 구한 소년 윌 터너와 재회하지만, 둘은 기이한 해적 잭 스패로우와 얽히며 예상치 못한 모험에 뛰어든다. 저주받은 해적들이 엘리자베스와 아즈텍 황금 동전을 노리고 있으며, 잭은 빼앗긴 자신의 배 블랙 펄을 되찾기 위해 윌과 손을 잡는다. 몇백 년에 걸친 저주, 바다 위의 전투, 그리고 해적 왕국의 규칙들이 어우러진 이 이야기는 자유와 의리, 운명에 대한 이야기를 유머와 스펙터클로 풀어낸다.',line:'"But you have heard of me."'},
  {id:46,title:'INDIANA JONES',fontName:'SF Fedora',fontClass:'fs-gritty',cat:'gritty',sz:'lg',mood:['adventurous','vintage','rugged','cinematic'],moodDesc:'펄프 픽션 만화책이나 모험 활극 포스터 같은 빈티지 액션 서체.',genre:'액션 / 어드벤처',director:'Steven Spielberg',year:1981,runtime:'115분',trivia:'스티븐 스필버그와 조지 루카스가 의기투합해 만든 모험 영화의 교과서로, 아카데미 5개 부문(편집, 미술, 음향, 시각효과, 특별상)을 수상했다. 해리슨 포드의 인디아나 존스는 이후 모험 영화 주인공의 전형이 되었다.',plot:'고고학자이자 대학 교수인 헨리 존스 주니어는 이집트에서 성서 속 유물인 잃어버린 성궤를 나치보다 먼저 손에 넣으라는 의뢰를 받는다. 그는 옛 동료 마리온 라벤우드와 함께 카이로로 향하고, 사막의 발굴 현장에서 나치의 추격을 따돌리며 단서를 모아나간다. 성궤는 고대의 신성한 힘을 품고 있으며, 인디아나는 그 힘이 잘못된 손에 들어가는 것을 막기 위해 목숨을 건다. 스필버그와 루카스가 의기투합한 이 모험 영화는 고전 시리얼 영화의 쾌감을 현대적으로 부활시킨 액션 어드벤처의 기준점이 되었다.',line:'"It\'s not the years, honey, it\'s the mileage."'},
  {id:47,title:'BEVERLY HILLS COP',fontName:'Beverly Hills Cop',fontClass:'fs-blackops',cat:'gritty',sz:'sm',mood:['bold-condensed','military','action','urban'],moodDesc:'거칠고 단단한 밀리터리풍 스텐실과 형사물의 반항적 낙서.',genre:'액션 / 코미디',director:'Martin Brest',year:1984,runtime:'105분',trivia:'에디 머피가 코미디와 액션을 오가는 형사 액슬 폴리를 연기하며 1984년 최고 흥행작 중 하나에 올랐다. 동명의 테마곡 \'Axel F\'는 빌보드 차트 상위권에 오르며 큰 인기를 끌었다.',plot:'디트로이트의 거침없는 형사 액슬 폴리는 오랜 친구가 살해당하자 비공식적으로 LA 비버리힐스로 향한다. 세련된 부자 동네의 경찰들은 규정과 예의를 중시하는 반면, 직관과 임기응변으로 거리를 누벼온 액슬과는 가는 방식이 전혀 다르다. 그러나 살인의 배후에 마약과 예술품 밀수로 엮인 거대한 범죄 조직이 있음을 밝혀낸 액슬은 마침내 동료 형사들과 손을 잡게 된다. 에디 머피의 폭발적인 코미디 연기와 경쾌한 OST가 결합된 이 영화는 80년대 버디 액션 코미디의 대표작이다.',line:'"Banana in the tailpipe."'},
  {id:48,title:'SONS OF ANARCHY',fontName:'Carnevalee Freakshow',fontClass:'fs-gritty',cat:'gritty',sz:'sm',mood:['gritty','rebellious','vintage','biker'],moodDesc:'가죽 재킷과 바이크가 연상되는 거칠고 빈티지한 아메리칸 클래식 서체.',genre:'드라마 / 범죄',director:'Kurt Sutter',year:2008,runtime:'45분 (에피소드)',trivia:'FX 채널에서 방영된 오토바이 갱단 드라마로, 셰익스피어의 \'햄릿\'에서 모티프를 가져온 가족 비극 서사로 호평받았다. 7개 시즌에 걸쳐 방영되며 두터운 팬층을 확보했다.',plot:'캘리포니아 소도시 차밍을 근거지로 둔 오토바이 갱단 SAMCRO의 부두목 재스 텔러는 조직과 가족 사이에서 끊임없이 갈등한다. 아버지의 낭만적이었던 조직 창설 이념과 현재의 범죄 집단으로 변모한 클럽 사이의 괴리를 일기를 통해 마주하며, 그는 진정한 리더십이 무엇인지를 고민한다. 마약 카르텔과의 거래, 경쟁 갱단과의 충돌, 법 집행 기관의 압박 속에서 클럽은 항상 칼날 위에 서 있다.',line:'"We are men who choose to live without the law."'},
  {id:49,title:'TWISTER',fontName:'Twister',fontClass:'fs-marker',cat:'gritty',sz:'sm',mood:['handwriting','distorted','chaotic','rough'],moodDesc:'토네이도의 강력한 소용돌이에 휩쓸려 거칠고 빠르게 휘갈겨진 형태.',genre:'재난 / 액션',director:'Jan de Bont',year:1996,runtime:'113분',trivia:'당시로서는 획기적이었던 CG 토네이도 표현으로 아카데미 시각효과상 후보에 올랐다. 빌 팩스턴과 헬렌 헌트가 폭풍을 쫓는 기상학자 부부를 연기했다.',plot:'기상학자 조 해딩과 그녀의 이혼 서류를 가져온 전남편이자 역시 기상학자인 빌은 우연히 함께 토네이도를 추적하는 여정에 나선다. 조의 팀은 토네이도 내부에 센서 장치를 투입해 폭풍의 구조를 규명하려 하지만, 그보다 앞서 경쟁 팀과 자연 자체가 끊임없이 방해한다. 화면을 집어삼키는 F4, F5급 토네이도가 오클라호마 평원을 초토화하는 동안 두 사람은 극한의 공포 속에서 서로의 감정을 다시 확인하게 된다.',line:'"It\'s already gone. Another cow."'},
  // ── SOFT, PLAYFUL & FRIENDLY
  {id:50,title:'CASPER',fontName:'Casper',fontClass:'fs-playful',cat:'playful',sz:'xl',mood:['soft','kitch','playful-fantasy','friendly'],moodDesc:'꼬마 유령의 말랑한 질감을 닮아 동글동글하게 굴린 유쾌한 아동 판타지 서체.',genre:'판타지 / 가족',director:'Brad Silberling',year:1995,runtime:'100분',trivia:'실사 영화에 등장하는 CG 캐릭터가 주연을 맡은 최초의 장편 영화로 평가받는다. 친근한 유령 캐스퍼의 이야기는 디지털 캐릭터 제작의 이정표가 되었다.',plot:'죽음이 무섭지 않은 착한 유령 캐스퍼는 세 명의 말썽꾸러기 삼촌 유령들과 함께 미국 메인주의 낡은 맨션 휘팩드 하우스에 산다. 그 집에 유령 교감 하비 박사와 그의 딸 캣이 이사 오면서 캐스퍼의 외로운 삶에 변화가 찾아온다. 캐스퍼는 캣에게 첫눈에 반하지만 삼촌들의 방해와 인간 세계와 유령 세계 사이의 간극은 둘의 우정을 시험한다. 숨겨진 보물과 캐스퍼의 과거 비밀이 얽히며, 죽음과 이별, 그리고 살아있는 동안 놓쳤던 것들에 대한 따뜻하고 쓸쓸한 이야기를 들려준다.',line:'"Can I keep you?"'},
  {id:51,title:'FINDING NEMO',fontName:'Findet Nemo',fontClass:'fs-playful',cat:'playful',sz:'lg',mood:['rounded','friendly','aquatic','soft','warm'],moodDesc:'물방울처럼 둥글고 유연하여 바다생물들의 친근함을 전달하는 애니메이션 무드.',genre:'애니메이션 / 어드벤처',director:'Andrew Stanton',year:2003,runtime:'100분',trivia:'픽사 애니메이션으로, 아카데미 장편 애니메이션상을 수상했으며 개봉 당시 역대 최고 흥행 애니메이션 기록을 세웠다. 바닷속 배경의 정교한 수중 표현은 당시 애니메이션 기술의 정점으로 평가받았다.',plot:'대보초에 사는 흰동가리 물고기 말린은 아내를 잃은 상처 때문에 지나치게 조심스럽고 과보호적인 아버지다. 어느 날 호기심 많은 아들 니모가 스쿠버 다이버에게 잡혀 시드니의 치과 수족관으로 끌려간다. 아무것도 모르는 채로 바다를 헤매는 말린은 기억력이 극히 짧은 파란 물고기 도리를 만나 함께 아들을 찾는 여정에 오른다. 상어, 해파리, 바다거북, 갈매기 등과 마주치며 말린은 세상이 무서운 곳만은 아님을 배워간다.',line:'"Just keep swimming."'},
  {id:52,title:'MONSTERS INC',fontName:'Monster AG',fontClass:'fs-playful',cat:'playful',sz:'md',mood:['playful','rounded','cartoonish','friendly'],moodDesc:'몬스터의 눈동자 장식 등이 가미된 귀엽고 뚱뚱한 볼륨감의 산세리프.',genre:'애니메이션 / 코미디',director:'Pete Docter',year:2001,runtime:'92분',trivia:'픽사가 그려낸 괴물들의 세계는 아카데미 주제가상을 수상했으며, 4개 부문 후보에 올랐다. 설리와 부의 우정, 그리고 순수한 매력이 전 세대에 걸쳐 사랑받았다.',plot:'몬스터 주식회사는 어린이들의 비명 소리를 에너지원으로 삼아 몬스터 도시의 전력을 공급하는 기업이다. 최고의 공포 요원 설리반과 그의 단짝 마이크 와조스키는 평화로운 일상을 보내던 중, 어린 인간 아이가 몬스터 세계로 넘어오는 사고를 겪는다. 설리는 부라고 이름 붙인 아이와 교감하며 진실을 깨달아간다. 회사 내 음모와 배신이 드러나고, 설리와 마이크는 부를 집으로 돌려보내기 위해 위험을 무릅쓴다.',line:'"We scare because we care."'},
  {id:53,title:'SHREK',fontName:'Shrek',fontClass:'fs-playful',cat:'playful',sz:'md',mood:['playful','fantasy','organic','whimsical'],moodDesc:'괴물의 귀를 닮은 위트 있는 장식과 동화책 느낌의 둥글고 투박한 유쾌함.',genre:'애니메이션 / 판타지',director:'Andrew Adamson & Vicky Jenson',year:2001,runtime:'90분',trivia:'드림웍스 애니메이션으로, 아카데미가 신설한 장편 애니메이션상의 첫 번째 수상작이라는 영예를 안았다. 동화 클리셰를 비트는 풍자적 유머로 애니메이션의 새로운 흐름을 만들었다.',plot:'저주받은 늪에서 혼자 살아가는 초록빛 오거 슈렉은 평화로운 고독을 원하지만, 어느 날 갑자기 동화 속 캐릭터들이 자신의 늪으로 쏟아져 들어온다. 슈렉은 자신의 땅을 돌려받는 조건으로 피오나 공주를 구해오기로 하고, 수다쟁이 당나귀 동키와 함께 길을 나선다. 그러나 여정 속에서 피오나에게도 감춰진 비밀이 있음이 드러나고, 슈렉은 처음으로 누군가와 진짜 연결되는 경험을 하게 된다. 외모와 편견, 사랑의 다양한 형태에 관한 유쾌한 우화다.',line:'"Ogres are like onions."'},
  {id:54,title:'ICE AGE',fontName:'Ice Age',fontClass:'fs-playful',cat:'playful',sz:'sm',mood:['chunky','playful','icy','cartoonish'],moodDesc:'얼음 블록을 깎아 만든 듯 통통하고 귀여운 원시 석기시대 스타일.',genre:'애니메이션 / 코미디',director:'Chris Wedge',year:2002,runtime:'81분',trivia:'블루스카이 스튜디오의 대표작으로, 도토리를 쫓는 다람쥐 스크랫은 대사 없이도 큰 인기를 끌며 시리즈의 마스코트가 되었다. 이후 5편까지 이어지는 장수 프랜차이즈로 성장했다.',plot:'빙하기가 시작되어 동물들이 대이동을 시작하던 중, 인간 아기 로스크가 엄마와 헤어져 혼자 남겨진다. 말이 많은 나무늘보 시드는 어린 아기를 돌보겠다고 나서고, 마침 지나가던 냉소적인 매머드 메니가 억지로 동행하게 된다. 비밀스러운 목적을 가진 검치호랑이 디에고가 합류하면서 이 어울리지 않는 셋은 함께 아기를 부모의 무리에게 돌려보내는 여정을 시작한다. 여정을 통해 셋은 가족이란 피가 아닌 선택과 신뢰로 만들어진다는 것을 깨달아간다.',line:'"Just keep moving."'},
  {id:55,title:'THE INCREDIBLES',fontName:'The Incredibles',fontClass:'fs-playful',cat:'playful',sz:'lg',mood:['retro-futuristic','heroic','dynamic','bold'],moodDesc:'60년대 미국 히어로 포스터 감성의 탄탄하고 생동감 넘치는 볼륨감.',genre:'애니메이션 / 슈퍼히어로',director:'Brad Bird',year:2004,runtime:'115분',trivia:'픽사가 슈퍼히어로 장르에 도전한 작품으로, 아카데미 장편 애니메이션상과 음향편집상을 수상했다. 브래드 버드 감독은 가족 드라마와 액션을 절묘하게 결합했다는 평가를 받았다.',plot:'슈퍼히어로가 법으로 금지된 세상, 초강력 인간 밥 파는 아내 헬렌과 세 아이를 데리고 평범한 교외 가정으로 살아가고 있다. 보험 회사에서 일하며 억눌린 영웅 본능을 주체하지 못하던 밥은 모든 슈퍼히어로를 제거하려는 신비의 인물 신드롬의 계략에 휘말린다. 아내 헬렌은 남편의 행방을 찾아 아이들과 함께 구조 작전에 나서고, 가족 모두가 숨겨두었던 각자의 슈퍼 능력을 발휘하게 된다. 개성과 능력을 억압하는 사회, 그리고 진정한 특별함의 의미에 관한 이야기를 담고 있다.',line:'"When everyone\'s super, no one will be."'},
  {id:56,title:'THE GOONIES',fontName:'Goonies',fontClass:'fs-playful',cat:'playful',sz:'sm',mood:['retro','playful','adventurous','kids'],moodDesc:'아이들의 모험을 담아 동글동글하면서도 장난스러운 빈티지 무드.',genre:'어드벤처 / 가족',director:'Richard Donner',year:1985,runtime:'114분',trivia:'스티븐 스필버그가 원작을 쓰고 리처드 도너가 연출한 모험 영화로, 1980년대를 대표하는 청소년 어드벤처물의 고전이다. 보물찾기에 나선 아이들의 우정 이야기는 이후 수많은 작품에 영향을 주었다.',plot:'오리건 해안가의 소도시, 미켈러와 친구들은 동네가 리조트 개발로 사라질 위기에 처했다는 소식을 듣는다. 마지막 주말을 맞은 미켈러 형의 방 다락에서 오래된 해적 지도를 발견한 아이들은 전설의 해적 외다리 윌리의 보물을 찾아 나선다. 동굴 미로와 부비트랩이 가득한 해저 동굴 속에서 아이들은 범죄 가족의 추격을 받으며 탈출과 보물 탐험을 동시에 진행해야 한다. 어른들의 세계에 맞서는 아이들의 용기와 우정, 그리고 마지막 여름에 대한 뭉클한 향수가 녹아있는 고전 어드벤처 영화다.',line:'"Goonies never say die!"'},
  // ── MODERN, MINIMAL & UNCANNY
  {id:57,title:'INCEPTION',fontName:'Gotham',fontClass:'fs-minimal',cat:'minimal',sz:'xl',mood:['minimal','cerebral','modern','geometric'],moodDesc:'정교하고 기하학적인 구조로 설계된 가장 이성적이고 현대적인 산세리프.',genre:'SF / 스릴러',director:'Christopher Nolan',year:2010,runtime:'148분',trivia:'크리스토퍼 놀란 감독의 독창적인 SF로, 아카데미 촬영상·시각효과상·음향편집상·음향믹싱상 4개 부문을 수상했다. 마지막 팽이 장면의 모호한 결말은 지금까지도 영화 팬들 사이에서 논쟁거리로 남아있다.',plot:'꿈 속에 침투해 정보를 훔쳐내는 기술을 가진 코브는 아내의 죽음에 연루된 누명 때문에 아이들과 멀리 떨어져 도피 생활을 하고 있다. 누명을 벗고 가족에게 돌아갈 기회와 함께, 그는 꿈에서 정보를 빼내는 것이 아닌 반대로 아이디어를 심는 인셉션이라는 전례 없는 임무를 의뢰받는다. 목표는 기업 후계자 로버트 피셔의 무의식 깊숙한 곳에 아버지의 기업을 해체하라는 생각을 심는 것이다. 꿈 속의 꿈 속의 꿈이라는 다층적 세계를 무대로, 이 영화는 기억과 죄책감, 그리고 집으로 돌아가는 길에 관한 이야기다.',line:'"You mustn\'t be afraid to dream a little bigger, darling."'},
  {id:58,title:'THE TRUMAN SHOW',fontName:'Truemania EEN',fontClass:'fs-minimal',cat:'minimal',sz:'lg',mood:['modern','minimal','clean','uncanny'],moodDesc:'단순하고 정제된 구조가 주는 현실적이면서도 어딘가 인공적인 방송 세트장 분위기.',genre:'드라마 / SF',director:'Peter Weir',year:1998,runtime:'103분',trivia:'피터 위어 감독과 짐 캐리의 진지한 연기 변신이 돋보이는 작품으로, 리얼리티 TV 시대를 예견했다는 평가를 받는다. 트루먼이 세트장의 끝, 하늘을 향해 걸어가는 마지막 장면은 영화사에 남는 명장면으로 꼽힌다.',plot:'삶의 모든 순간이 방송되어 왔지만 정작 본인만 모르는 남자, 트루먼 버뱅크. 그는 태어나면서부터 거대한 야외 스튜디오 씨씨헤이븐 아일랜드에서 살아왔고, 주변의 모든 사람은 배우다. 삶에 이상한 균열들을 감지하기 시작하면서 트루먼은 자신이 알던 세계의 진실을 의심하기 시작한다. 방송 시청자들은 그가 진실을 깨닫는 순간을 바라보며 안타까워하고, 제작자 크리스토프는 트루먼을 세트 안에 붙잡아두기 위해 모든 수단을 동원한다.',line:'"Good morning, and in case I don\'t see ya, good afternoon, good evening, and good night!"'},
  {id:59,title:'INSIDE JOB',fontName:'Futura Medium',fontClass:'fs-minimal',cat:'minimal',sz:'md',mood:['modern','minimal','geometric','corporate'],moodDesc:'기업 비밀이나 정부 음모론에 어울리는 날카롭고 단돈된 정통 기하학 산세리프.',genre:'다큐멘터리',director:'Charles Ferguson',year:2010,runtime:'108분',trivia:'2008년 글로벌 금융위기의 구조적 원인을 파헤친 다큐멘터리로, 아카데미 장편 다큐멘터리상을 수상했다. 맷 데이먼이 내레이션을 맡아 복잡한 금융 시스템을 알기 쉽게 풀어냈다.',plot:'2008년, 전 세계를 뒤흔든 금융위기는 갑자기 발생한 사고가 아니었다. 이 다큐멘터리는 수십 년에 걸쳐 월스트리트와 정부, 학계가 어떻게 규제 완화와 탐욕의 고리를 형성했는지를 치밀하게 추적한다. 모기지 담보 증권과 신용 부도 스왑이라는 복잡한 금융 상품이 어떻게 위기의 도화선이 되었는지, 그리고 그 과정에서 누가 얼마나 큰 이익을 취했는지를 당사자들과의 인터뷰와 자료를 통해 폭로한다. 위기를 경고한 이들은 무시당했고, 책임자들은 처벌받지 않았다.',line:'"The financial industry became a crime scene."'},
  {id:60,title:'THE ELEPHANT MAN',fontName:'Strange World',fontClass:'fs-minimal',cat:'minimal',sz:'md',mood:['distorted','uncanny','melancholic','vintage'],moodDesc:'울퉁불퉁하고 뒤틀린 형태가 주는 서글프고 기묘한 빈티지 인쇄물 질감.',genre:'드라마 / 역사',director:'David Lynch',year:1980,runtime:'124분',trivia:'조셉 메릭이라는 실존 인물의 삶을 그린 작품으로, 아카데미 8개 부문 후보에 올랐다. 데이빗 린치 감독 특유의 흑백 영상미와 인간 존엄에 대한 메시지가 깊은 울림을 남겼다.',plot:'19세기 런던, 유랑 서커스단에서 구경거리로 전시되던 심한 기형의 남자 조셉 메릭이 젊은 외과 의사 프레더릭 트리브스와 만나게 된다. 처음에는 의학적 호기심으로 접근했던 트리브스는 조셉이 지적이고 섬세한 내면을 가진 사람임을 알게 된다. 메릭은 런던 병원에 거처를 마련하고 처음으로 존엄한 인간으로 대우받는 삶을 경험한다. 그러나 끊임없는 전시와 동정, 그리고 스스로 생존할 수 없는 몸의 한계 속에서 그는 진정한 평화를 어디서 찾을 수 있는지를 묻는다.',line:'"I am not an animal! I am a human being!"'},
  {id:61,title:'THE SIXTH SENSE',fontName:'The Sixth Sense',fontClass:'fs-satisfy',cat:'minimal',sz:'sm',mood:['eerie','uncanny','mysterious','soft'],moodDesc:'보이지 않는 존재에 대한 조용하고 서늘한 공포감을 담은 힘 빠진 듯한 필기체.',genre:'스릴러 / 공포',director:'M. Night Shyamalan',year:1999,runtime:'107분',trivia:'M. 나이트 샤말란 감독을 일약 스타덤에 올린 작품으로, 아카데미 6개 부문 후보에 올랐다. \'나는 죽은 사람들이 보여요\'라는 대사와 반전 결말은 영화사에 길이 회자되는 명장면이 되었다.',plot:'필라델피아의 아동 심리학자 말콤 크로우는 수년 전 치료를 포기한 환자에게 총을 맞는 사건을 겪은 후 트라우마를 안고 살아간다. 그는 죽은 사람들이 보인다고 주장하는 여덟 살 소년 콜 시어를 만나며 새 출발의 기회를 잡으려 한다. 처음에는 망상이라 여겼지만, 콜이 전달하는 구체적인 메시지들이 현실과 맞아떨어지면서 말콤은 점점 믿게 된다. 콜이 유령들의 두려움을 인정하고 그들의 이야기를 들어주기 시작하면서 놀라운 사실들이 드러나고, 말콤 역시 자신의 상황에 관한 충격적인 진실과 마주하게 된다.',line:'"I see dead people."'},
  {id:62,title:'SIGNS',fontName:'Signs-Zeichen',fontClass:'fs-minimal',cat:'minimal',sz:'sm',mood:['minimal','eerie','mysterious','typewriter-like'],moodDesc:'타자기의 잉크가 덜 찍힌 듯한 얇고 불안한 구조가 주는 미스터리함.',genre:'SF / 공포',director:'M. Night Shyamalan',year:2002,runtime:'106분',trivia:'외계 생명체의 침공을 한 가족의 시점에서 그려낸 작품으로, 멜 깁슨이 신앙을 잃은 전직 목사를 연기했다. 거대한 재난을 직접 보여주지 않고 암시하는 연출 방식이 화제를 모았다.',plot:'펜실베이니아의 작은 농장, 전직 신부이자 아버지인 그레이엄 호스는 아내를 잃은 이후 신앙을 버리고 살아가고 있다. 어느 아침 광활한 옥수수밭에 거대한 미스터리 서클이 생겨난 것을 발견하고, 전 세계적으로 이 현상이 보고된다. 그것이 장난인지, 외계 존재의 신호인지 알 수 없는 상황에서 가족들은 불안에 휩싸인다. 외계 존재의 위협이 문 앞까지 다가온 그날 밤, 그레이엄은 우연이라 여겼던 모든 것들이 어쩌면 필연이었음을, 그리고 믿음이 가장 예상치 못한 형태로 돌아온다는 것을 깨닫게 된다.',line:'"Tell me what you see."'},
  // ── HANDWRITING & CALLIGRAPHY
  {id:63,title:'Aladdin',fontName:'Aladdin',fontClass:'fs-handwriting',cat:'handwriting',sz:'xl',mood:['handwriting-calligraphy','fantasy','exotic','flowing'],moodDesc:'이국적이고 유려한 곡선의 아랍풍 판타지 캘리그라피.',genre:'애니메이션 / 판타지',director:'Ron Clements & John Musker',year:1992,runtime:'90분',trivia:'디즈니 애니메이션의 황금기를 대표하는 작품 중 하나로, 故 로빈 윌리엄스의 지니 연기는 애니메이션 더빙 연기의 전설로 남아있다. 아카데미 음악상과 주제가상(\'A Whole New World\')을 수상했다.',plot:'아그라바 왕국의 거리에서 하루하루 빵과 과일을 훔쳐 먹으며 살아가는 소년 알라딘은 언젠가 자신도 궁전에 살 수 있으리라는 꿈을 품고 있다. 어느 날 변장한 공주 자스민을 만나 첫눈에 반하지만, 신분의 차이가 둘 사이를 가로막는다. 악의 대신 자파르의 계략에 이용되어 마법 동굴에 들어간 알라딘은 마법 램프 속의 지니를 만나 세 가지 소원을 얻게 된다. 왕자로 변장해 자스민의 사랑을 얻으려 하지만 거짓 위에 세워진 관계는 흔들리고, 알라딘은 진정한 자신의 모습이 무엇인지 직면해야 한다.',line:'"Do you trust me?"'},
  {id:64,title:'Casablanca',fontName:'Casablanca',fontClass:'fs-satisfy',cat:'handwriting',sz:'lg',mood:['handwriting','elegant','vintage-romantic','flowing'],moodDesc:'과거 유럽의 낭만과 애절한 서사를 담아 유려하게 흐르는 정통 클래식 캘리그라피.',genre:'로맨스 / 드라마',director:'Michael Curtiz',year:1942,runtime:'102분',trivia:'아카데미 작품상, 감독상, 각본상을 수상했으며, 미국영화연구소가 선정한 \'역대 최고의 명대사\' 1위에 빛나는 대사를 다수 보유한 작품이다. 70년 넘게 사랑받으며 고전 할리우드 영화의 정수로 꼽힌다.',plot:'제2차 세계 대전이 한창인 1941년, 모로코 카사블랑카는 유럽을 탈출하려는 피난민들로 가득하다. 릭 블레인은 이 도시에서 카페를 운영하며 중립적 입장을 고수하고 있지만, 어느 날 파리에서 사랑했다가 이유도 모른 채 떠나보낸 연인 일자 룬드가 나타난다. 그녀 곁에는 나치에 맞선 레지스탕스 지도자 라즐로가 함께 있었다. 릭은 유럽 탈출을 도울 수 있는 통행증을 갖고 있고, 세 사람의 운명은 뒤얽힌다. 사랑, 전쟁, 그리고 희생이라는 주제 위에서 릭이 내리는 결단은 영화 역사상 가장 숭고한 이별 장면 중 하나로 남는다.',line:'"Here\'s looking at you, kid."'},
  {id:65,title:'Death Note',fontName:'Death Note',fontClass:'fs-marker',cat:'handwriting',sz:'md',mood:['distorted','handwriting','sharp','unsettling'],moodDesc:'오른쪽으로 날카롭게 뻗친 불안정하고 기괴한 필기 느낌.',genre:'스릴러 / 미스터리',director:'Shusuke Kaneko',year:2006,runtime:'126분',trivia:'츠구미 오바의 동명 만화를 원작으로 한 일본 실사영화로, 천재 고등학생과 사신의 노트를 둘러싼 두뇌 싸움을 그렸다. 큰 인기에 힘입어 속편과 스핀오프, 할리우드 리메이크까지 제작되었다.',plot:'일본 최고의 수재 고등학생 야가미 라이토는 어느 날 하늘에서 떨어진 검은 노트 데스노트를 발견한다. 이름을 적으면 그 사람이 죽는다는 이 노트의 힘을 이용해 그는 세상의 범죄자들을 심판하기 시작한다. 처음에는 이상주의적인 정의감에서 출발했지만, 점점 절대적 권력에 도취되어 자신이 신과 같은 존재라는 망상에 빠져든다. 한편 세계적인 천재 탐정 L이 킬러 키라의 정체를 추적하고, 두 천재의 심리전은 치밀하게 전개된다. 정의와 심판, 권력의 부패에 관한 깊은 윤리적 물음을 던지는 이 이야기는 절대적 권력은 절대적으로 부패한다는 진리를 향해 나아간다.',line:'"I am Justice!"'},
  {id:66,title:'Sleepy Hollow',fontName:'Sleepy Hollow',fontClass:'fs-satisfy',cat:'handwriting',sz:'md',mood:['handwriting','gothic','dreamy','mysterious'],moodDesc:'유려하고 흐르는 듯한 고딕 필기체. 서늘한 안개 속에서 뻗어 나오는 듯한 형태.',genre:'공포 / 미스터리',director:'Tim Burton',year:1999,runtime:'105분',trivia:'팀 버튼 감독 특유의 고딕풍 비주얼이 돋보이는 작품으로, 아카데미 미술상을 수상했다. 워싱턴 어빙의 고전 괴담을 원작으로 하되, 미스터리 추리극의 색채를 더했다.',plot:'1799년, 뉴욕의 이상주의적 경찰관 이카보드 크레인은 슬리피 할로우 마을에서 발생한 기이한 참수 연쇄 살인을 조사하기 위해 파견된다. 마을 사람들은 미국 독립전쟁 때 전사한 독일 용병 헤시안 기사의 유령이 말을 타고 나타나 머리를 베어간다고 믿는다. 크레인은 과학적 수사 방법으로 진실을 밝히려 하지만, 거대한 나무 아래 묻힌 진짜 해골이 발굴되고 살인이 멈추지 않으면서 미신과 현실의 경계가 흔들린다. 팀 버튼 감독의 고딕 미학이 정점에 달한 이 작품은 안개 속에서 죽음이 걸어 나오는 공포와 사랑이 묘하게 공존하는 독특한 세계를 만들어낸다.',line:'"Death is the only adventure you have left."'},
  {id:67,title:'Twilight',fontName:'Twilight New Moon',fontClass:'fs-satisfy',cat:'handwriting',sz:'sm',mood:['soft','dreamy','romantic','calligraphy'],moodDesc:'얇고 감성적인 곡선으로 이루어져 서정적이고 몽환적인 뱀파이어 로맨스 무드.',genre:'로맨스 / 판타지',director:'Catherine Hardwicke',year:2008,runtime:'122분',trivia:'스테파니 메이어의 동명 베스트셀러 소설을 원작으로 하며, 개봉과 동시에 전 세계적인 \'트와일라잇 신드롬\'을 일으켰다. 크리스틴 스튜어트와 로버트 패틴슨은 이 작품을 통해 단숨에 세계적인 스타로 떠올랐다.',plot:'소녀 벨라 스완은 어머니와 새 아버지와의 생활을 정리하고 비가 잦은 포크스 마을의 아버지에게로 이사한다. 전학 간 고등학교에서 에드워드 컬렌이라는 수수께끼 같은 소년을 만나고, 그가 수백 년을 살아온 뱀파이어임을 알게 된다. 서로에게 이끌리는 둘의 관계는 인간과 뱀파이어 사이에 존재하는 근본적인 위험 때문에 항상 긴장감이 흐른다. 에드워드의 가족들은 벨라를 받아들이거나 거부하고, 그녀의 피를 노리는 적대적인 뱀파이어가 나타나면서 이야기는 위기를 맞는다.',line:'"And so the lion fell in love with the lamb."'},
  {id:68,title:'The Nightmare Before Christmas',fontName:"Burton's Nightmare",fontClass:'fs-satisfy',cat:'handwriting',sz:'sm',mood:['gothic','whimsical','spooky','kitch'],moodDesc:'기괴한 동화 + 할로윈 감성의 뒤틀린 고딕 필기체.',genre:'애니메이션 / 다크 판타지',director:'Henry Selick',year:1993,runtime:'76분',trivia:'팀 버튼이 제작하고 헨리 셀릭이 연출한 스톱모션 애니메이션의 걸작으로, 핼러윈과 크리스마스를 동시에 대표하는 작품으로 자리잡았다. 모든 장면이 인형과 세트를 직접 움직여 촬영한 정교한 수작업으로 완성되었다.',plot:'핼러윈 마을의 호박왕 잭 스켈링턴은 매년 반복되는 공포 축제에 지쳐 삶의 의미를 잃었다. 숲 속을 헤매다 다른 계절의 왕국들로 통하는 문들을 발견한 잭은 크리스마스 마을의 따뜻하고 반짝이는 세계에 압도된다. 크리스마스를 이해하려 하지만 이해 대신 모방을 선택한 잭은 산타 클로스를 납치하고 자신이 크리스마스를 대신 집행하기로 결심한다. 모든 것이 뒤틀린 결과를 낳으면서 잭은 자신이 그리웠던 것이 무엇인지, 그리고 바로 곁에 있던 샐리라는 존재가 얼마나 소중한지를 뒤늦게 깨닫는다.',line:'"I\'m the Pumpkin King!"'}
];
let selectedMovieId=null,archiveCat=null,archiveList=[],archiveIdx=0;
function goToPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(id==='explore'){selectedMovieId=null;renderGrid();closePanel();requestAnimationFrame(fitCardTitles);}
}
const SIZE_TITLE={xl:'t-xl',lg:'t-lg',md:'t-md',sm:'t-sm'};
const SIZE_CARD={xl:'sz-xl',lg:'sz-lg',md:'',sm:'sz-sm'};
/* 카테고리별 라운드 로빈 셔플 */
function getMixed(){
  const cats={};
  MOVIES.forEach(m=>{if(!cats[m.cat])cats[m.cat]=[];cats[m.cat].push(m);});
  const groups=Object.values(cats);
  const out=[];
  const maxLen=Math.max(...groups.map(g=>g.length));
  for(let i=0;i<maxLen;i++) groups.forEach(g=>{if(i<g.length)out.push(g[i]);});
  return out;
}
/* 카테고리 순서를 유지하면서, 큰 사이즈(xl/lg)가 위쪽에만 몰리지 않고
   스크롤 전체에 고르게 섞이도록 사이즈별로 다시 엮어준다 */
function weaveSizes(list){
  const buckets={xl:[],lg:[],md:[],sm:[]};
  list.forEach(m=>buckets[(m.sz in buckets)?m.sz:'md'].push(m));
  const pattern=['xl','sm','lg','md','sm','lg','md','sm','xl','md','sm','lg'];
  const out=[];
  let pi=0;
  while(out.length<list.length){
    const want=pattern[pi%pattern.length];
    pi++;
    let picked=null;
    if(buckets[want].length) picked=buckets[want].shift();
    else{
      for(const k of ['xl','lg','md','sm']){
        if(buckets[k].length){picked=buckets[k].shift();break;}
      }
    }
    if(picked) out.push(picked);
  }
  return out;
}
/* 그리드 칸 크기(가로 span x 세로 span) - 모자이크처럼 리듬감 있게 배치, 아래로 갈수록도 동일하게 큰 칸 유지 */
const SIZE_SPAN={xl:['gx-4','gy-2'],lg:['gx-3','gy-2'],md:['gx-3','gy-1'],sm:['gx-2','gy-1']};
const SIZE_SPAN_NUM={xl:[4,2],lg:[3,2],md:[3,1],sm:[2,1]};
/* 메인 핑크를 기본으로, 가끔 더 어두운 핑크 톤으로 변주 */
const PINK_PALETTE=['var(--accent)','var(--accent)','#a8285e','var(--accent)','#9a2154','var(--accent)','#901f4f','var(--accent)','#6b1f42'];
/* 배경이 드러나는 어두운 '구멍' 칸 - 랜딩 모자이크의 진한 톤과 동일 계열, 높이 변주를 더 다양하게 */
const HOLE_COLORS=['#380c21','#2a0b18','#451029'];
const HOLE_SPANS=[['gx-2','gy-2'],['gx-1','gy-1'],['gx-2','gy-1'],['gx-1','gy-2'],['gx-3','gy-1'],['gx-1','gy-1']];
const HOLE_SPANS_NUM=[[2,2],[1,1],[2,1],[1,2],[3,1],[1,1]];
/* 빈 공간을 채우는, 텍스트 없는 칸 중 가장 어두운 자주색 */
const FILLER_COLOR='#170610';
const GRID_COLS=12;
/* CSS의 grid-auto-flow:dense 와 동일한 방식으로 빈 칸을 직접 계산해서
   카드/구멍/채움 박스를 모두 명시적으로 배치한다 */
function renderGrid(){
  const grid=document.getElementById('explore-grid');
  grid.innerHTML='';
  const occupied=[]; // occupied[row][col] = true/false
  function ensureRow(r){ while(occupied.length<=r) occupied.push(new Array(GRID_COLS).fill(false)); }
  function fits(row,col,colSpan,rowSpan){
    if(col+colSpan>GRID_COLS) return false;
    ensureRow(row+rowSpan-1);
    for(let r=row;r<row+rowSpan;r++) for(let c=col;c<col+colSpan;c++) if(occupied[r][c]) return false;
    return true;
  }
  function place(colSpan,rowSpan){
    for(let row=0;;row++){
      for(let col=0;col<=GRID_COLS-colSpan;col++){
        if(fits(row,col,colSpan,rowSpan)){
          ensureRow(row+rowSpan-1);
          for(let r=row;r<row+rowSpan;r++) for(let c=col;c<col+colSpan;c++) occupied[r][c]=true;
          return {row,col};
        }
      }
    }
  }
  let holeStep=0,colorStep=0;
  weaveSizes(getMixed()).forEach((movie,i)=>{
    const card=document.createElement('div');
    const [colSpan,rowSpan]=SIZE_SPAN_NUM[movie.sz]||SIZE_SPAN_NUM.md;
    const pos=place(colSpan,rowSpan);
    card.style.gridColumn=`${pos.col+1} / span ${colSpan}`;
    card.style.gridRow=`${pos.row+1} / span ${rowSpan}`;
    card.className=['font-card',SIZE_CARD[movie.sz],movie.id===selectedMovieId?'selected':(selectedMovieId?'dimmed':'')].filter(Boolean).join(' ');
    card.dataset.id=movie.id;
    card.style.background=PINK_PALETTE[colorStep%PINK_PALETTE.length];
    colorStep++;
    const titleSize=SIZE_TITLE[movie.sz]||SIZE_TITLE.md;
    card.innerHTML=`<div class="font-card-title ${titleSize} ${movie.fontClass}">${movie.title}</div><div class="font-card-meta">${movie.fontName}&ensp;&middot;&ensp;${movie.title}</div>`;
    if(movie.id===selectedMovieId){card.style.setProperty('--cat-color',CATEGORIES[movie.cat].color);card.dataset.bg=card.style.background;card.style.background=CATEGORIES[movie.cat].color;}
    card.addEventListener('click',()=>onCardClick(movie));
    grid.appendChild(card);
    if(i>0&&(i+1)%4===0){
      const [hcol,hrow]=HOLE_SPANS_NUM[holeStep%HOLE_SPANS_NUM.length];
      const hpos=place(hcol,hrow);
      const hole=document.createElement('div');
      hole.className='grid-hole';
      hole.style.gridColumn=`${hpos.col+1} / span ${hcol}`;
      hole.style.gridRow=`${hpos.row+1} / span ${hrow}`;
      hole.style.background=HOLE_COLORS[holeStep%HOLE_COLORS.length];
      holeStep++;
      grid.appendChild(hole);
    }
  });
  // 남은 빈 칸을 가장 어두운 자주색의 텍스트 없는 박스로 채운다
  const maxRow=occupied.length;
  for(let r=0;r<maxRow;r++){
    for(let c=0;c<GRID_COLS;c++){
      if(occupied[r][c]) continue;
      let w=1;
      while(c+w<GRID_COLS && !occupied[r][c+w] && w<4) w++;
      let h=1;
      while(r+h<maxRow && h<2){
        let rowFree=true;
        for(let cc=c;cc<c+w;cc++) if(occupied[r+h][cc]){rowFree=false;break;}
        if(!rowFree) break;
        h++;
      }
      for(let rr=r;rr<r+h;rr++) for(let cc=c;cc<c+w;cc++) occupied[rr][cc]=true;
      const filler=document.createElement('div');
      filler.className='grid-hole';
      filler.style.gridColumn=`${c+1} / span ${w}`;
      filler.style.gridRow=`${r+1} / span ${h}`;
      filler.style.background=FILLER_COLOR;
      grid.appendChild(filler);
    }
  }
}
function onCardClick(movie){
  selectedMovieId=movie.id;
  const catColor=CATEGORIES[movie.cat].color;
  document.querySelectorAll('.font-card').forEach(card=>{
    const id=Number(card.dataset.id);
    const isSel=id===movie.id;
    card.classList.toggle('selected',isSel);
    card.classList.toggle('dimmed',!isSel);
    if(isSel){card.style.setProperty('--cat-color',catColor);card.dataset.bg=card.style.background;card.style.background=catColor;}
    else{card.style.removeProperty('--cat-color');if(card.dataset.bg){card.style.background=card.dataset.bg;}}
  });
  openPanel(movie);
  setTimeout(fitCardTitles,520);
}
function closePanel(){
  selectedMovieId=null;
  document.getElementById('explore-panel').classList.remove('open');
  document.getElementById('explore-panel').style.removeProperty('--cat-color');
  document.querySelectorAll('.font-card').forEach(c=>{c.classList.remove('selected','dimmed');c.style.removeProperty('--cat-color');if(c.dataset.bg){c.style.background=c.dataset.bg;}});
  setTimeout(fitCardTitles,520);
}
function openPanel(movie){
  const cat=CATEGORIES[movie.cat];
  const panel=document.getElementById('explore-panel');
  panel.style.setProperty('--cat-color',cat.color);
  document.getElementById('panel-inner').innerHTML=`
    <button class="btn-back-sm" onclick="closePanel()"><svg width="10" height="8" viewBox="0 0 12 8" fill="none"><path d="M11 4H1M1 4L4 1M1 4L4 7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>All Fonts</button>
    <div>
      <div class="panel-label">Font</div>
      <div class="${movie.fontClass}" style="font-size:48px;line-height:1.15;padding-bottom:0.1rem;color:var(--text);">${movie.title}</div>
    </div>
    <div class="divider"></div>
    <div>
      <div class="panel-label">Font Info</div>
      <div class="panel-font-name ${movie.fontClass}">${movie.fontName}</div>
      <div class="panel-sub">Movie: ${movie.title}</div>
    </div>
    <div>
      <div class="panel-label">Mood</div>
      <div class="mood-tags">${movie.mood.map(t=>`<span class="mood-tag">${t}</span>`).join('')}</div>
      <div class="panel-mood-desc">${movie.moodDesc}</div>
    </div>
    <div class="divider"></div>
    <div>
      <div class="panel-label">Category</div>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-desc">${cat.desc}</div>
    </div>
    <button class="btn-archive" onclick="goToArchive(${movie.id})">Explore Similar Mood Films <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 4H11M11 4L8 1M11 4L8 7" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  `;
  panel.classList.add('open');
}
function goToArchive(movieId){
  const seed=MOVIES.find(m=>m.id===movieId);
  archiveCat=seed.cat;
  archiveList=MOVIES.filter(m=>m.cat===seed.cat);
  archiveIdx=archiveList.findIndex(m=>m.id===movieId);
  document.getElementById('page-archive').style.setProperty('--cat-color',CATEGORIES[archiveCat].color);
  renderArchive();goToPage('archive');
}
function renderArchive(){
  document.getElementById('archive-cat-label').textContent=CATEGORIES[archiveCat].name;
  renderThumbs();renderMain();
}
function renderThumbs(){
  const container=document.getElementById('archive-thumbs');
  container.innerHTML='';
  archiveList.forEach((movie,i)=>{
    const el=document.createElement('div');
    el.className=`thumb-item ${i===archiveIdx?'active':''}`;
    el.innerHTML=`<div class="thumb-title ${movie.fontClass}" style="font-size:0.9rem;">${movie.title}</div><div class="thumb-font-name">${movie.fontName}</div>`;
    el.addEventListener('click',()=>{archiveIdx=i;document.querySelectorAll('.thumb-item').forEach((t,j)=>t.classList.toggle('active',j===i));renderMain();});
    container.appendChild(el);
  });
}
/* 명대사 길이에 따라 박스의 가로 너비를 달리해 박스 크기가 명대사 길이에 맞게 보이도록 함 */
function quoteStyle(line){
  const len=line.length;
  const width=Math.min(Math.max(len+8,22),85);
  return `width:${width}ch;`;
}
/* 무드 태그를 공유하는 다른 영화 추천 목록 (최대 4개, 공유 태그 많은 순) */
function relatedByMood(movie){
  return MOVIES.filter(m=>m.id!==movie.id)
    .map(m=>({m,shared:m.mood.filter(t=>movie.mood.includes(t))}))
    .filter(x=>x.shared.length>0)
    .sort((a,b)=>b.shared.length-a.shared.length)
    .slice(0,4);
}
function renderMain(){
  const movie=archiveList[archiveIdx];
  document.getElementById('archive-counter').textContent=`${archiveIdx+1} / ${archiveList.length}`;
  document.getElementById('archive-main').innerHTML=`
    <div><div class="archive-display ${movie.fontClass} display-size">${movie.title}</div></div>
    <div class="archive-arrows">
      <button class="arr-btn" onclick="navArchive(-1)" ${archiveIdx===0?'disabled':''}>&#8592;</button>
      <button class="arr-btn" onclick="navArchive(1)"  ${archiveIdx===archiveList.length-1?'disabled':''}>&#8594;</button>
    </div>
    <div class="divider"></div>
    <div class="mood-tags">${movie.mood.map(t=>`<span class="mood-tag">${t}</span>`).join('')}</div>
    <div class="info-grid">
      <div class="info-block"><div class="info-lbl">Font Name</div><div class="info-val bold ${movie.fontClass}">${movie.fontName}</div></div>
      <div class="info-block"><div class="info-lbl">Genre</div><div class="info-val">${movie.genre}</div></div>
      <div class="info-block"><div class="info-lbl">Director</div><div class="info-val">${movie.director}</div></div>
      <div class="info-block"><div class="info-lbl">Release Year</div><div class="info-val">${movie.year}</div></div>
      <div class="info-block"><div class="info-lbl">Running Time</div><div class="info-val">${movie.runtime}</div></div>
      <div class="info-block" style="grid-column:1/-1;"><div class="info-lbl">Font Style</div><div class="info-val">${movie.moodDesc}</div></div>
    </div>
    <div class="divider"></div>
    <div class="info-block"><div class="info-lbl">Synopsis</div><div class="info-val">${movie.plot}</div></div>
    <div class="info-block"><div class="info-lbl">Behind the Story</div><div class="info-val">${movie.trivia}</div></div>
    <div class="quote-block" style="${quoteStyle(movie.line)}">${movie.line}</div>
    <div class="divider"></div>
    <div class="info-block"><div class="info-lbl">Related by Mood</div></div>
    <div class="related-grid">
      ${relatedByMood(movie).map(({m,shared})=>`
        <div class="related-card">
          <div class="related-title ${m.fontClass}">${m.title}</div>
          <div class="related-tags">${shared.map(t=>`<span class="mood-tag">${t}</span>`).join('')}</div>
        </div>
      `).join('')}
    </div>
  `;
  document.querySelectorAll('.thumb-item').forEach((t,j)=>t.classList.toggle('active',j===archiveIdx));
  const thumbs=document.querySelectorAll('.thumb-item');
  if(thumbs[archiveIdx])thumbs[archiveIdx].scrollIntoView({behavior:'smooth',block:'nearest'});
}
function navArchive(dir){
  const next=archiveIdx+dir;
  if(next<0||next>=archiveList.length)return;
  archiveIdx=next;renderMain();
}
/* 카드 제목 글자가 카드 폭보다 길어 단어 중간이 끊겨 줄바꿈되는 문제 방지:
   기준 폰트 크기에서 시작해, 단어 단위 줄바꿈만 허용한 상태로
   가로 overflow가 없어질 때까지 폰트 크기를 점진적으로 줄인다 */
function fitCardTitles(){
  document.querySelectorAll('.font-card-title').forEach(el=>{
    if(!el.dataset.baseFs){
      el.dataset.baseFs=parseFloat(getComputedStyle(el).fontSize);
    }
    let fs=parseFloat(el.dataset.baseFs);
    const min=fs*0.5;
    el.style.overflowWrap='normal';
    el.style.wordBreak='keep-all';
    el.style.fontSize=fs+'px';
    while(el.scrollWidth>el.clientWidth+1 && fs>min){
      fs-=1;
      el.style.fontSize=fs+'px';
    }
    el.style.overflowWrap='break-word';
  });
}
let _fitResizeTimer=null;
window.addEventListener('resize',()=>{
  clearTimeout(_fitResizeTimer);
  _fitResizeTimer=setTimeout(fitCardTitles,200);
});
renderGrid();
requestAnimationFrame(fitCardTitles);