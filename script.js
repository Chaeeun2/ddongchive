$(document).ready(function() {
    // 텍스트 리스트 배열
    const textList = [
        {
            left: "",
            right: "진 오소리",
            meaning: "오소리가 너구리 굴에서 함께 살면서 너구리의 똥까지 져 나른다는 데서, 남이 더러워서 하지 않는 일을 도맡아 하거나 남의 뒤치다꺼리를 하는 사람을 놀림조로 이르는 말."
        },
        {
            left: "",
            right: "친 막대기",
            meaning: "천하게 되어 아무짝에도 못 쓰게 된 물건이나 버림받은 사람을 이르는 말."
        },
        {
            left: "",
            right: "덩이 굴리듯 한다",
            meaning: "아무 데도 소용되지 않는 물건이므로 아무렇게나 함부로 다룬다는 말."
        },
        {
            left: "",
            right: "싸고 성낸다",
            meaning: "자기가 방귀를 뀌고 오히려 남보고 성낸다는 뜻으로, 잘못을 저지른 쪽에서 오히려 남에게 성냄을 비꼬는 말."
        },
        {
            left: "",
            right: "묻은 개 쫓듯",
            meaning: "어떤 부정적인 대상이 나타났을 때 여유를 주지 않고 마구 쫓아내는 모양을 비유적으로 이르는 말."
        },
        {
            left: "",
            right: "먹은 곰의 상",
            meaning: "불쾌하여 심하게 찌푸린 얼굴을 비유적으로 이르는 말."
        },
        {
            left: "",
            right: "떨어진 데 섰다",
            meaning: "뜻밖에 재수 좋은 일이 생겼다는 말."
        },
        {
            left: "",
            right: "은 말라도 구리다",
            meaning: "한번 한 나쁜 일은 쉽게 그 흔적을 없애기가 어렵다는 말."
        },
        {
            left: "",
            right: "때문에 살인 난다",
            meaning: "보잘것없는 것을 가지고 이익을 다투다가 사고가 난다는 말."
        },
        {
            left: "",
            right: "찌른 막대 꼬챙이",
            meaning: "천하게 되어 아무짝에도 못 쓰게 된 물건이나 버림받은 사람을 이르는 말."
        },
        {
            left: "똥 중에 고양이",
            right: "이 제일 구리다",
            meaning: "고양이같이 간교한 성격의 인물이 제일 고약하다는 말."
        },
        {
            left: "",
            right: "누고 개 불러 대듯",
            meaning: "필요하면 아무 때나 마구 불러 대는 것을 비유적으로 이르는 말."
        },
        {
            left: "",
            right: "싸고 매화타령 한다",
            meaning: "제 허물을 부끄러워할 줄 모르고 비위 좋게 날뛴다는 말."
        },
        {
            left: "",
            right: "누는 놈 주저앉히기",
            meaning: "고약하고 잔인한 심사를 이르는 말."
        },
        {
            left: "",
            right: "싼 년이 핑계 없을까",
            meaning: "아무리 큰 잘못을 저지른 사람도 그것을 변명하고 이유를 붙일 수 있다는 말."
        },
        {
            left: "",
            right: "은 칠수록 튀어 오른다",
            meaning: "악한 사람을 건드리면 불유쾌한 일만 생긴다는 말."
        },
        {
            left: "",
            right: "먹은 개 구린내 풍긴다",
            meaning: "겉으로는 아무렇지도 않으나 어디에 가도 그 본성은 드러나게 되어 있음을 이르는 말."
        },
        {
            left: "",
            right: "주워 먹은 곰 상판대기",
            meaning: "불쾌하여 심하게 찌푸린 얼굴을 비유적으로 이르는 말."
        },
        {
            left: "",
            right: "을 주물렀나 손속도 좋다",
            meaning: "똥을 주무르면 재수가 있다는 데서, 노름판에서 운수 좋게 돈을 잘 딴다는 뜻으로 쓰는 말."
        },
        {
            left: "",
            right: "마려운 계집 국거리 썰듯",
            meaning: "자신의 일이 급하여 일을 아무렇게나 마구 해치움을 이르는 말."
        },
        {
            left: "",
            right: "마려운 계집 국거리 썰듯",
            meaning: "자신의 일이 급하여 일을 아무렇게나 마구 해치움을 이르는 말."
        },
        {
            left: "",
            right: "뀐 년이 바람맞이에 선다",
            meaning: "미운 사람이 더욱 미운 짓을 함을 이르는 말."
        },
        {
            left: "",
            right: "누고 밑 아니 씻은 것 같다",
            meaning: "뒤처리가 깨끗하지 않아 마음에 꺼림칙하다는 말."
        },
        {
            left: "",
            right: "누면 분칠하여 말려 두겠다",
            meaning: "사람의 똥에 분을 칠하여 하얗게 말려 두었다가 흰 개의 흰 똥을 약으로 구하는 사람이 있으면 팔아먹겠다는 뜻으로, 악독하고 인색한 사람을 이르는 말."
        },
        {
            left: "",
            right: "누러 가서 밥 달라고 하느냐",
            meaning: "처음에 목적하던 일을 하러 가서 전혀 딴짓을 함을 이르는 말."
        },
        {
            left: "",
            right: "벌레가 제 몸 더러운 줄 모른다",
            meaning: "사람은 제 자신의 잘못이나 결점은 모른다는 말."
        },
        {
            left: "",
            right: "이 무서워 피하나 더러워 피하지",
            meaning: "악하거나 같잖은 사람을 상대하지 아니하고 피하는 것은 그가 무서워서가 아니라 상대할 가치가 없어서 피하는 것이라는 말."
        },
        {
            left: "",
            right: "묻은 접시가 재 묻은 접시를 흉본다",
            meaning: "자기는 더 큰 흉이 있으면서 도리어 남의 작은 흉을 본다는 말."
        },
        {
            left: "",
            right: "똥 누고 간 우물도 다시 먹을 날이 있다",
            meaning: "두 번 다시 안 볼 것같이 하여도 나중에 다시 만나 사정하게 됨을 비유적으로 이르는 말."
        },
        {
            left: "",
            right: "똥 누러 갈 적 마음 다르고 올 적 마음 다르다",
            meaning: "자기 일이 아주 급한 때는 통사정하며 매달리다가 그 일을 무사히 다 마치고 나면 모른 체하고 지낸다는 말."
        },
        {
            left: "",
            right: "먹던 강아지는 안 들키고 겨 먹던 강아지는 들킨다",
            meaning: "크게 나쁜 짓을 한 자는 들키지 않고 대수롭지 않은 짓을 한 자는 들켜서 남의 허물까지 뒤집어쓰게 된다는 말."
        },
        {
            left: "",
            right: "누는 놈 주저앉히기",
            meaning: "고약하고 잔인한 심사를 이르는 말."
        },
        {
            left: "",
            right: "묻은 개가 겨 묻은 개 나무란다",
            meaning: "자기는 더 큰 흉이 있으면서 도리어 남의 작은 흉을 본다는 말."
        },
        {
            left: "",
            right: "싼 놈은 달아나고 방귀 뀐 놈만 잡혔다",
            meaning: "크게 나쁜 일을 한 사람은 들키지 아니하고 그보다 덜한 죄를 지은 사람은 들키어서 애매하게 남의 허물까지 뒤집어쓰게 됨을 비유적으로 이르는 말."
        },
        {
            left: "파리똥도 ",
            right: "이다",
            meaning: "약간의 차이는 있다 하더라도 그 본질은 다 같음을 비유적으로 이르는 말."
        },
        {
            left: "강아지똥은 ",
            right: "이 아닌가",
            meaning: "약간의 차이는 있다 하더라도 그 본질은 다 같음을 비유적으로 이르는 말."
        },
        {
            left: "방 보아 ",
            right: "싼다",
            meaning: "1. 사람의 지위나 우열 따위를 보아 대우를 달리한다는 말. 2. 잘 살펴서 경우에 맞는 처사를 한다는 말."
        },
        {
            left: "새 바지에 ",
            right: "싼다",
            meaning: "1. 염치없는 행동을 비유적으로 이르는 말. 2. 잘된 것을 만져서 도리어 못 되게 그르치는 경우를 비유적으로 이르는 말."
        },
        {
            left: "키 큰 암소 ",
            right: "누듯",
            meaning: "1. 일을 쉽게 함을 비유적으로 이르는 말. 2. 하는 짓이 어설프게 보임을 비꼬는 말."
        },
        {
            left: "아끼다 ",
            right: "된다",
            meaning: "물건을 너무 아끼기만 하다가는 잃어버리거나 못 쓰게 됨을 비유적으로 이르는 말."
        },
        {
            left: "개하고 ",
            right: " 다투랴",
            meaning: "본성이 포학한 사람과는 더불어 견주거나 다툴 필요가 없음을 비유적으로 이르는 말."
        },
        {
            left: "승냥이 ",
            right: "이라",
            meaning: "어지럽고 지저분한 것을 비유적으로 이르는 말."
        },
        {
            left: "족제비 ",
            right: "누듯",
            meaning: "눈물을 찔끔찔끔 흘리는 모양을 비유적으로 이르는 말."
        },
        {
            left: "혼인날 ",
            right: "쌌다",
            meaning: "일이 공교롭게 되어 처신이 사납게 됨을 비유적으로 이르는 말."
        },
        {
            left: "괴 ",
            right: " 같이 싼다",
            meaning: "똥을 조금씩 누는 것을 비유적으로 이르는 말."
        },
        {
            left: "헌 갓 쓰고 ",
            right: "누기",
            meaning: "체면을 세우기는 이미 글렀으니 좀 염치없는 짓을 한다고 하여도 상관이 없다는 말."
        },
        {
            left: "인사 알고 ",
            right: "싼다",
            meaning: "사리를 아는 사람이 당치 않은 행동을 하는 경우를 비난조로 이르는 말."
        },
        {
            left: "적은 것은 ",
            right: " 아닌가",
            meaning: "나쁜 짓을 조금 했다고 하여 안 했다고 발뺌을 할 수는 없음을 비유적으로 이르는 말."
        },
        {
            left: "먹는 소가 ",
            right: "을 누지",
            meaning: "무슨 일이든 거기에는 반드시 그렇게 된 까닭이 있음을 비유적으로 이르는 말."
        },
        {
            left: "밥 팔아 ",
            right: " 사 먹겠다",
            meaning: "사람이 미련하고 부족한 것을 비꼬는 말."
        },
        {
            left: "한 살 더 먹고 ",
            right: " 싼다",
            meaning: "나이를 더 먹어 가면서 철없는 짓을 하는 경우를 비꼬아 이르는 말."
        },
        {
            left: "한 살 더 먹고 ",
            right: " 싼다",
            meaning: "나이를 더 먹어 가면서 철없는 짓을 하는 경우를 비꼬아 이르는 말."
        },
        {
            left: "까마귀",
            right: "헤치듯",
            meaning: "일을 잘 못하는 모양을 비유적으로 이르는 말."
        },
        {
            left: "개 눈에는 ",
            right: "만 보인다",
            meaning: "평소에 자신이 좋아하거나 관심을 가지고 있는 것만이 눈에 띈다는 것을 놀림조로 이르는 말."
        },
        {
            left: "방귀 자라 ",
            right: " 된다",
            meaning: " 처음에 대단하지 않게 시작하였던 것도 그 정도가 심해지면 처치할 수 없을 만큼 말썽거리가 됨을 비유적으로 이르는 말."
        },
        {
            left: "우물 밑에 ",
            right: " 누기",
            meaning: "심술 사납고 고약한 짓을 비유적으로 이르는 말."
        },
        {
            left: "바람 먹고 구름",
            right: " 싼다",
            meaning: "형체도 없는 바람을 먹고 둥둥 떠가는 구름 똥을 싼다는 뜻으로, 허황된 짓을 하는 경우를 비꼬는 말."
        },
        {
            left: "앉은 개 입에 ",
            right: " 들어가나",
            meaning: "일하지 아니하고 가만히 있으면 먹을 것이 생길 수 없음을 비유적으로 이르는 말."
        },
        {
            left: "핫바지에 ",
            right: " 싼 비위",
            meaning: "비위가 매우 좋은 사람을 비유적으로 이르는 말."
        },
        {
            left: "지린 것은 ",
            right: " 아닌가",
            meaning: "나쁜 짓을 조금 했다고 하여 안 했다고 발뺌을 할 수는 없음을 비유적으로 이르는 말."
        },
        {
            left: "급하다고 갓 쓰고",
            right: " 싸랴",
            meaning: "1. 아무리 급해도 일에는 차례가 있다는 말. 2. 아무리 급해도 예의범절은 지켜야 한다는 말."
        },
        {
            left: "가늘게 먹고 가는",
            right: " 싸라",
            meaning: "너무 욕심을 부리다가는 봉변을 당하기 쉬우니 제힘에 맞게 적당히 취하라는 것을 비유적으로 이르는 말."
        },
        {
            left: "한 번 ",
            right: " 눈 개가 일생 눈다고 한다",
            meaning: "1. 어쩌다 한 번 똥 눈 개를 보고 늘 똥 눈 개라고 한다는 뜻으로, 한 번 실수하여 오점을 남기면 그것이 평생 가는 법임을 교훈적으로 이르는 말. 2. 한 번 나쁘게 보면 계속 나쁘게 봄을 부정적으로 이르는 말."
        },
        {
            left: "남이 눈 ",
            right: "에 주저앉는다",
            meaning: "남이 잘못을 저질렀는데 애매하게 자기가 피해를 입게 됨을 비유적으로 이르는 말."
        },
        {
            left: "점잖은 개가",
            right: "을 먹는다",
            meaning: "의젓한 체하면서 못된 짓을 한다는 말."
        },
        {
            left: "쇠 먹은 ",
            right: "은 삭지 않는다",
            meaning: "뇌물을 먹이면 반드시 효과가 있음을 비유적으로 이르는 말."
        },
        {
            left: "눈썹만 뽑아도 ",
            right: " 나오겠다",
            meaning: "조그만 괴로움도 이겨 내지 못하고 쩔쩔매는 것을 비유적으로 이르는 말."
        },
        {
            left: "제 눈 ",
            right: "에 주저앉는다",
            meaning: "남을 해치려고 한 일에 도리어 자기가 걸려들어 해를 보게 됨을 비유적으로 이르는 말."
        },
        {
            left: "여윈 강아지 ",
            right: " 탐한다",
            meaning: "곤궁해진 사람이 음식을 몹시 탐한다는 말."
        },
        {
            left: "쉬파리 ",
            right: " 갈기듯 한다",
            meaning: "주책없이 무책임한 짓을 함을 비유적으로 이르는 말."
        },
        {
            left: "고양이",
            right: "도 약에 쓰려면 없다",
            meaning: "‘개똥도 약에 쓰려면 없다’의 북한 속담."
        },
        {
            left: "앉아 ",
            right: " 누기는 발허리나 시지",
            meaning: "앉아서 똥 눌 때는 하다못해 발허리라도 시지만 그런 어려움조차 없다는 뜻으로, 앉아 똥 누기보다 일이 쉬울 때 비유적으로 이르는 말."
        },
        {
            left: "무섭지는 않아도 ",
            right: " 쌌다는 격",
            meaning: "분명히 나타난 결과와 사실에 대하여 구구하게 그렇지 아니하다고 변명함을 이르는 말."
        },
        {
            left: "가랑잎으로 ",
            right: " 싸먹겠다",
            meaning: "잘살던 사람이 별안간 몹시 가난해져서 어찌할 수 없는 신세가 됨을 비유적으로 이르는 말."
        },
        {
            left: "비단보에 개",
            right: "",
            meaning: "겉모양은 그럴듯하게 번드르르하나 내용은 흉하거나 추잡함을 비유적으로 이르는 말."
        },
        {
            left: "파리똥은 ",
            right: "이 아니랴",
            meaning: "약간의 차이는 있다 하더라도 그 본질은 다 같음을 비유적으로 이르는 말."
        },
        {
            left: "닭의 ",
            right: "이 엿 같아도 먹지 못한다",
            meaning: "겉보기에는 비슷하게 생겼으나 실지 내용은 전혀 쓸모없는 딴 것임을 비유적으로 이르는 말."
        },
        {
            left: "저 긷지 않는다고 우물에 ",
            right: "눌까",
            meaning: "자기 이익과 직접 관계가 없는 남의 경우라도 살펴 주고 남에게 해가 되는 일은 하지 말아야 한다는 말."
        },
        {
            left: "오리 알에 제 ",
            right: " 묻은 줄 모른다",
            meaning: "사람이 자기 결함에 어둡다는 말."
        },
        {
            left: "염소 물",
            right: " 누는 것 보았나",
            meaning: "있을 수 없는 일을 이르는 말."
        },
        {
            left: "범도 보기 전에 ",
            right: "을 싼다",
            meaning: "지레 겁을 냄을 비유적으로 이르는 말."
        },
        {
            left: "미운 강아지 우쭐거리며 ",
            right: "싼다",
            meaning: "미운 강아지는 조용히 있는 것도 눈에 거슬리는데 오히려 똥을 싸면서도 우쭐거려 더욱 밉다는 뜻으로, 미운 자가 유난히도 보기 싫고 미운 짓만 골라 하고 있음을 비유적으로 이르는 말."
        },
        {
            left: "다시 긷지 아니한다고 이 우물에 ",
            right: "을 눌까",
            meaning: "1. 두 번 다시 안 볼 것같이 하여도 나중에 다시 만나 사정하게 됨을 비유적으로 이르는 말. 2. 자기의 지위나 지체가 월등해졌다고 전의 것을 다시 안 볼 듯이 괄시할 수 없다는 말."
        },
        {
            left: "빨리 먹은 콩밥 ",
            right: " 눌 때 보자 한다",
            meaning: "꼭꼭 씹지 아니하고 급하게 삼켜 버린 콩은 삭지 아니한 채 그대로 나온다는 뜻으로, 무슨 일이든 급히 서두르면 탈이 생김을 비유적으로 이르는 말."
        },
        {
            left: "개 새끼 밉다니까 우쭐대며 ",
            right: " 싼다",
            meaning: "얄미운 놈이 잘난 체하며 못되게 구는 꼴을 비속하게 이르는 말."
        },
        {
            left: "지절거리는 ",
            right: " 본 오리라",
            meaning: "이러쿵저러쿵 수다스럽게 떠들며 쓸데없는 말을 많이 하는 사람을 놀림조로 이르는 말."
        },
        {
            left: "과부 집 ",
            right: "넉가래 내세우듯",
            meaning: "일을 변통하는 주변도 없으면서 쓸데없는 호기를 부리며 고집함을 비유적으로 이르는 말."
        },
        {
            left: "꼿꼿하기는 서서 ",
            right: " 누겠다",
            meaning: "고집이 세어 조금도 융통성이 없음을 비유적으로 이르는 말."
        },
        {
            left: "방귀가 잦으면 ",
            right: " 싸기 쉽다",
            meaning: "어떤 현상과 연관이 있는 징조가 자주 나타나게 되면 필경 그 현상이 생기기 마련이라는 뜻으로, 무슨 일이나 소문이 잦으면 실현되기 쉬움을 비유적으로 이르는 말."
        },
        {
            left: "마음은 걸걸해도 왕골자리에 ",
            right: " 싼다",
            meaning: "말로는 잘난 체 큰소리를 하여도 실제로는 못난 짓만 함을 비유적으로 이르는 말."
        },
        {
            left: "두 계집 둔 놈의 ",
            right: "은 개도 안 먹는다",
            meaning: "첩을 둔 자의 마음은 몹시 괴로워 속이 썩는다는 말."
        },
        {
            left: "명문 집어먹고 휴지 ",
            right: " 눌 놈",
            meaning: "의리를 저버리거나 법을 어기기 일쑤인 막된 사람을 욕하여 이르는 말."
        },
        {
            left: "무릇인지 닭의 ",
            right: "인지 모른다",
            meaning: "알아내어 구별하기 힘듦을 이르는 말."
        },
        {
            left: "상추밭에 ",
            right: " 싼 개는 저 개 저 개 한다",
            meaning: "상추밭에 똥을 누다 들킨 개는 얼씬만 하여도 저 개 하며 쫓아낸다는 뜻으로, 한 번 잘못을 저지르다 사람들의 눈에 띄면 늘 의심을 받게 됨을 이르는 말."
        },
        {
            left: "사냥개 언 ",
            right: " 들어먹듯",
            meaning: "음식을 매우 빨리 먹어 버리는 모습을 비유적으로 이르는 말."
        },
        {
            left: "의주 파발도 ",
            right: " 눌 떄가 있다",
            meaning: "아무리 급한 일이 있어도 잠시 틈을 낼 수 있음을 비유적으로 이르는 말."
        },
        {
            left: "서울 사람을 못 속이면 보름을 ",
            right: "을 못 눈다",
            meaning: "시골 사람이 서울 사람을 못 속이면 보름 동안 똥을 못 눌 정도로 속을 태운다는 뜻으로, 시골 사람 중에 서울 사람을 속이려는 사람이 많음을 이르는 말."
        },
        {
            left: "초학 훈장의 ",
            right: "은 개도 안 먹는다",
            meaning: "선생 노릇 하기가 무척 어렵고 힘듦을 비유적으로 이르는 말."
        },
        {
            left: "주모 보면 염소 ",
            right: " 보고 설사한다",
            meaning: "술을 조금도 못한다는 말."
        },
        {
            left: "번연히 알면서 새 바지에 ",
            right: " 싼다",
            meaning: "사리 판단을 할 줄 아는 사람이 실수를 저지르는 경우를 비유적으로 이르는 말."
        },
        {
            left: "우물에 ",
            right: "을 누어도 다시 그 우물을 먹는다",
            meaning: "두 번 다시 안 볼 것같이 하여도 나중에 다시 만나 사정하게 됨을 비유적으로 이르는 말."
        },
        {
            left: "제 얼굴엔 분 바르고 남의 얼굴엔 ",
            right: " 바른다",
            meaning: "1. 저만 위할 줄 안다는 말. 2. 잘된 일은 자기 낯만 세우고 못된 일은 남이 한 것처럼 말한다는 말."
        },
        {
            left: "누지 못하는 ",
            right: "을 으드득 누라 한다",
            meaning: "되지 않을 것을 억지로 졸라 하게 함을 비유적으로 이르는 말."
        },
        {
            left: "여물 많이 먹은 소 ",
            right: " 눌 때 알아본다",
            meaning: "남모르게 감쪽같이 한 일이라도 저지른 죄는 세상에 드러나고야 만다는 말."
        },
        {
            left: "경주인 집에 ",
            right: " 누러 갔다가 잡혀간다",
            meaning: "경주인이 위에 바칠 것을 못하고 있으면 차사가 와서 그 집에 있는 사람들을 모두 다 잡아가면서 똥 누러 갔던 사람까지도 잡아갔다는 뜻으로, 애매한 일로 봉변을 당함을 비유적으로 이르는 말."
        },
        {
            left: "오입쟁이 헌 갓 쓰고 ",
            right: " 누기는 예사다",
            meaning: "방탕한 오입쟁이라 헌 갓을 쓰고 똥을 누는 따위의 무례한 행동을 하는 것은 이상할 것이 없다는 뜻으로, 되지못한 자가 못된 짓을 하여도 놀랄 것은 아니라는 말."
        },
        {
            left: "소라가 ",
            right: " 누러 가니 소라게 기어들었다",
            meaning: "잠시 빈틈을 타서 남의 자리를 빼앗아 차지하는 짓을 비유적으로 이르는 말."
        },
        {
            left: "왜장녀냐 제명월이냐 ",
            right: " 덮개냐",
            meaning: "매무시가 흐트러져 어지럽고 더러움을 이르는 말."
        },
        {
            left: "남 눈 ",
            right: "에 주저앉고 애매한 두꺼비 떡돌에 치인다",
            meaning: "남이 잘못을 저질렀는데 애매하게 자기가 피해를 입게 됨을 비유적으로 이르는 말."
        },
        {
            left: "까마귀",
            right: "도 열닷 냥 하면 물에 깔긴다",
            meaning: "평소에 흔하던 것도 막상 긴하게 쓰려고 구하면 없다는 말."
        },
        {
            left: "방위 보아 ",
            right: " 눈다",
            meaning: "1. 사람의 됨됨이를 보아서 대접함을 이르는 말. 2. 잘 살펴서 경우에 맞는 처사를 한다는 말."
        },
        {
            left: "",
            right: "본 오리 같다",
            meaning: "게걸이 든 것처럼 먹음을 비유적으로 이르는 말."
        },
        {
            left: "식전 개가 ",
            right: "을 참지",
            meaning: "늘 하는 일을 다시는 안 하겠다고 다짐하는 사람에게 놀림조로 이르는 말."
        },
        {
            left: "우는 아이 ",
            right: "먹이기",
            meaning: "몰인정하고 심술 사나운 짓을 이르는 말."
        },
        {
            left: "파리",
            right: " 눈 천장 같다",
            meaning: "얼굴에 주근깨가 파리똥같이 가득함을 놀림조로 이르는 말."
        },
        {
            left: "",
            right: "싸는 데 개 부르듯",
            meaning: "무슨 일만 있으면 막 불러다가 일을 시킨다는 말."
        },
        {
            left: "누운 소 ",
            right: " 누듯 한다",
            meaning: "무슨 일을 힘들이지 않고 쉽게 해낸다는 말."
        },
        {
            left: "제",
            right: " 구린 줄 모른다",
            meaning: "자기의 허물을 깨닫지 못함을 비유적으로 이르는 말."
        },
        {
            left: "오리알에 제",
            right: " 묻은 격",
            meaning: "제 본색에 과히 어긋나지 않는 일이어서 별로 흠잡을 것이 없이 수수하게 어울림을 비유적으로 이르는 말."
        },
        {
            left: "",
            right: " 묻은 속옷을 팔아서라도",
            meaning: "일이 궁박한 경우에는 염치를 돌보지 않고 무슨 방법이라도 써서 힘쓰겠다는 말."
        },
        {
            left: "개가 ",
            right: "을 마다할까",
            meaning: "틀림없이 좋을 텐데 짐짓 싫다고 거절하는 것을 비꼬아 이르는 말."
        },
        {
            left: "이 빠진 강아지 언 ",
            right: "에 덤빈다",
            meaning: "능력도 없는 자가 주제넘는 짓을 함을 이르는 말."
        },
        {
            left: "",
            right: "은 건드릴수록 구린내만 난다",
            meaning: "악한 사람을 건드리면 불쾌한 일만 생긴다는 말."
        },
        {
            left: "궤 속에서 녹슨 돈은 ",
            right: "도 못 산다",
            meaning: "돈은 넣어만 두지 말고 쓸 때 써야 그 값어치를 다한다는 말."
        },
        {
            left: "궤 속에서 녹슨 돈은 ",
            right: "도 못 산다",
            meaning: "돈은 넣어만 두지 말고 쓸 때 써야 그 값어치를 다한다는 말."
        },
        {
            left: "까마귀 ",
            right: "도 약에 쓰려면 오백 냥이라",
            meaning: "평소에 흔하던 것도 막상 쓰려고 찾으면 귀해져서 비싼 값을 치르게 된다는 말."
        },
        {
            left: "개도 부지런해야 더운 ",
            right: "을 얻어먹는다",
            meaning: "사람이 잘 살려면 부지런해야 된다는 뜻으로 이르는 말."
        },
        {
            left: "까마귀 ",
            right: " 헤치듯",
            meaning: "일을 제대로 하지 못함을 이르는 말."
        },
        {
            left: "검은",
            right: " 누고 나면 부모 은공을 알게 된다",
            meaning: "애를 낳아 보면 부모 귀한 줄 알게 된다는 말."
        },
        {
            left: "",
            right: " 떨어진 데 섰다",
            meaning: "뜻밖에 재수 좋은 일이 생겼다는 말."
        },
        {
            left: "안뒷간에 ",
            right: " 누고 안 아가씨더러 밑 씻겨 달라겠다",
            meaning: "지나치게 염치가 없고 경솔한 경우를 비난조로 이르는 말."
        },
        {
            left: "여윈 강아지 ",
            right: " 탐한다",
            meaning: "곤궁해진 사람은 하찮은 음식까지도 몹시 탐한다는 말."
        },
        {
            left: "",
            right: "싼 누덕 바지 치키듯",
            meaning: "남을 자꾸 추어주는 모양을 비유적으로 이르는 말."
        },
        {
            left: "닭알에 눈 ",
            right: "도 제 똥 묻은 게 좋다",
            meaning: "비록 하찮은 것이라도 제 것이 남의 것보다 낫다는 말."
        },
        {
            left: "곱다고 안아 준 아기 바지에 ",
            right: "싼다",
            meaning: "은혜를 입은 사람이 은혜를 베푼 사람에게 도리어 해를 입힘을 비유적으로 이르는 말."
        },
        {
            left: "금 판 돈도 돈이고 ",
            right: " 판 돈도 돈이다",
            meaning: "형식이나 과정은 비록 달라도 본질에 있어서는 결과가 같은 경우를 비유적으로 이르는 말."
        }
    ];
    
    // 셔플된 배열을 저장할 변수
    let shuffledList = [];
    let currentIndex = 0;
    
    // 배열 셔플 함수 (Fisher-Yates 알고리즘)
    function shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    // 새로운 셔플 배열 생성
    function generateNewShuffle() {
        shuffledList = shuffleArray(textList);
        currentIndex = 0;
    }
    
    // 다음 텍스트 선택 함수
    function selectNextText() {
        // 모든 항목을 다 사용했으면 새로운 셔플 생성
        if (currentIndex >= shuffledList.length) {
            generateNewShuffle();
        }
        
        const selectedText = shuffledList[currentIndex];
        currentIndex++;
        return selectedText;
    }
    
    // 텍스트 업데이트 함수
    function updateTexts() {
        const selectedText = selectNextText();
        
        $('.text_left').text(selectedText.left);
        $('.text_right').text(selectedText.right);
        
        // width 체크 및 줄바꿈 조정 (DOM 업데이트 완료 후)
        setTimeout(function() {
            checkAndAdjustLayout();
        }, 100);
    }
    
    // 레이아웃 체크 및 조정 함수
    function checkAndAdjustLayout() {
        const windowWidth = $(window).width();
        
        // min-width 769px에서만 실행
        if (windowWidth < 769) {
            return;
        }
        
        const $textLeft = $('.text_left');
        const $ddong = $('.ddong');
        const $textRight = $('.text_right');
        
        const leftText = $textLeft.text().trim();
        const rightText = $textRight.text().trim();
        
        // 먼저 모든 스타일을 초기화
        $('.text_left, .text_right').css({
            'white-space': 'nowrap',
            'max-width': 'none',
            'width': 'auto'
        });
        
        // 잠시 후 실제 width 계산
        setTimeout(function() {
            const leftWidth = $textLeft[0].scrollWidth;
            const ddongWidth = $ddong[0].scrollWidth;
            const rightWidth = $textRight[0].scrollWidth;
            const gap = 30; // gap 값을 30으로 수정
            const totalWidth = leftWidth + ddongWidth + rightWidth + (gap * 2);
            const maxWidth = windowWidth * 0.9;
            
            // 90%를 넘을 때만 줄바꿈 적용
            if (totalWidth > maxWidth) {
                if (!leftText || !rightText) {
                    // 하나라도 없는 경우: 더 넓은 max-width
                    $('.text_left, .text_right').css({
                        'white-space': 'normal',
                        'max-width': '80vw'
                    });
                } else {
                    // 둘 다 있는 경우: 더 좁은 max-width
                    $('.text_left, .text_right').css({
                        'white-space': 'normal',
                        'max-width': '50vw'
                    });
                }
                
                // max-width 적용 후 다시 width 계산하여 정확한 값 적용
                setTimeout(function() {
                    const newLeftWidth = $textLeft[0].scrollWidth;
                    const newRightWidth = $textRight[0].scrollWidth;
                }, 50);
            }
        }, 100);
    }
    
    // 초기 셔플 생성 및 텍스트 설정
    generateNewShuffle();
    updateTexts();
    
    // 윈도우 리사이즈 시에도 레이아웃 체크 (디바운스 적용)
    let resizeTimer;
    $(window).on('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            checkAndAdjustLayout();
        }, 100);
    });
    
    // 화면 클릭 이벤트 리스너
    $(document).on('click', function() {
        const $textLeft = $('.text_left');
        const $textRight = $('.text_right');
        const windowWidth = $(window).width();
        
        // 클릭하자마자 줄바꿈 제거
        $('.text_left, .text_right').css('white-space', 'nowrap');
        
        if (windowWidth >= 769) {
            // 769px 이상: width 애니메이션
            $textLeft.animate({
                width: 0
            }, {
                duration: 800,
                easing: 'easeInOutQuart'
            });
            
            $textRight.animate({
                width: 0
            }, {
                duration: 800,
                easing: 'easeInOutQuart'
            });
            
            // 800ms 후에 새로운 텍스트로 업데이트하고 다시 원래 크기로 애니메이션
            setTimeout(function() {
                // 새로운 텍스트 선택
                updateTexts();
                
                // 새로운 텍스트의 실제 width로 애니메이션
                $textLeft.animate({
                    width: $textLeft[0].scrollWidth
                }, {
                    duration: 800,
                    easing: 'easeInOutQuart'
                });
                
                $textRight.animate({
                    width: $textRight[0].scrollWidth
                }, {
                    duration: 800,
                    easing: 'easeInOutQuart'
                });
            }, 800);
        } else {
            // 768px 이하: height 애니메이션
            $textLeft.animate({
                height: 0
            }, {
                duration: 800,
                easing: 'easeInOutQuart'
            });
            
            $textRight.animate({
                height: 0
            }, {
                duration: 800,
                easing: 'easeInOutQuart'
            });
            
            // 800ms 후에 새로운 텍스트로 업데이트하고 다시 원래 크기로 애니메이션
            setTimeout(function() {
                // 새로운 텍스트 선택
                updateTexts();
                
                // 새로운 텍스트의 실제 height로 애니메이션
                $textLeft.animate({
                    height: $textLeft[0].scrollHeight
                }, {
                    duration: 800,
                    easing: 'easeInOutQuart'
                });
                
                $textRight.animate({
                    height: $textRight[0].scrollHeight
                }, {
                    duration: 800,
                    easing: 'easeInOutQuart'
                });
            }, 800);
        }
    });
});
